# Vinícius Neves Costa · CV

Bilingual résumé built with Zola 0.23.6 and Readable Resume. The root selects a language from the visitor’s saved choice or browser preferences. Share `/pt/` or `/en/` to link directly to one version.

Edit `content/pt/_index.md` and `content/_index.en.md`. Each Vercel build prints both freshly built language pages to PDF using their print stylesheet. HTML and downloads are published together.

To preview the complete site locally, run `npm ci`, then `npm run build` with Zola on your PATH. Serve the result with `python3 -m http.server -d public`. On macOS the export uses Google Chrome. Set `CHROME_BIN` to select another Chromium executable.
