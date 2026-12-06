import { readFile } from "node:fs/promises";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

// The print browser runs offline. Embed the same font files referenced by the web stylesheet.
async function printStyles() {
  const stylesheet = new URL("../public/sidebar.css", import.meta.url);
  const css = await readFile(stylesheet, "utf8");
  const fontURLs = /url\("(fonts\/[\w-]+\.woff2)"\)/g;
  const embedded = new Map();
  for (const [, path] of css.matchAll(fontURLs)) {
    const font = await readFile(new URL(path, stylesheet));
    embedded.set(path, font.toString("base64"));
  }
  return css.replace(fontURLs, (_, path) => `url("data:font/woff2;base64,${embedded.get(path)}")`);
}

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
    const [html, css] = await Promise.all([
      readFile(new URL(`../public/${lang}/index.html`, import.meta.url), "utf8"),
      printStyles(),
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
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const face of document.fonts) {
        if (face.status === "error") throw new Error(`Could not load ${face.family}`);
      }
    });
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
