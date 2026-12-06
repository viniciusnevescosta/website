import { readFile } from "node:fs/promises";
import { join } from "node:path";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export default async function resumePdf(request, response) {
  const lang = new URL(request.url, "http://localhost").searchParams.get("lang");
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    response.writeHead(405).end();
    return;
  }
  if (lang !== "pt" && lang !== "en") {
    response.writeHead(404).end();
    return;
  }

  let browser;
  try {
    const output = join(process.cwd(), "public");
    const [html, css] = await Promise.all([
      readFile(join(output, lang, "index.html"), "utf8"),
      readFile(join(output, "sidebar.css"), "utf8"),
    ]);
    const localChrome = process.env.CHROME_BIN ||
      (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "");
    browser = await puppeteer.launch({
      executablePath: localChrome || await chromium.executablePath(),
      args: localChrome ? [] : chromium.args,
      headless: true,
    });
    const page = await browser.newPage();
    await page.setJavaScriptEnabled(false);
    await page.setOfflineMode(true);
    await page.emulateMediaType("print");
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: css });
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    response.writeHead(200, {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="vinicius-neves-costa-${lang}.pdf"`,
      "Link": `<https://cv.viniciusnevescosta.com/${lang}/>; rel="canonical"`,
    }).end(Buffer.from(pdf));
  } catch (error) {
    console.error("Résumé PDF generation failed", error);
    response.writeHead(500).end("PDF generation failed.");
  } finally {
    if (browser) await browser.close();
  }
}
