import { createServer } from "node:http";
import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import sirv from "sirv";

const output = resolve("public");
const downloads = join(output, "downloads");
const server = createServer(sirv(output));
await new Promise((listen, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", listen);
});

let browser;
try {
  const localChrome = process.env.CHROME_BIN ||
    (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "");
  browser = await puppeteer.launch({
    executablePath: localChrome || await chromium.executablePath(),
    args: localChrome ? [] : chromium.args,
    headless: localChrome ? true : "shell",
  });
  await mkdir(downloads, { recursive: true });
  for (const lang of ["pt", "en"]) {
    const page = await browser.newPage();
    const url = `http://127.0.0.1:${server.address().port}/${lang}/`;
    const response = await page.goto(url, { waitUntil: "networkidle0" });
    if (!response?.ok() || await page.$eval("html", html => html.lang) !== lang) {
      throw new Error(`Could not render the ${lang} résumé at ${url}`);
    }
    await page.waitForSelector("main.sheet h1");
    await page.emulateMediaType("print");
    await page.pdf({
      path: join(downloads, `vinicius-neves-costa-${lang}.pdf`),
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      printBackground: true,
    });
    await page.close();
  }
} finally {
  try { await browser?.close(); } finally { server.close(); }
}
