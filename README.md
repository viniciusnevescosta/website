# Vinícius Neves Costa · CV

Bilingual résumé built with Zola 0.23.6 and Readable Resume. The root selects a language from the visitor’s saved choice or browser preferences. Share `/pt/` or `/en/` to link directly to one version.

Edit `content/pt/_index.md` and `content/_index.en.md`. Each PDF download prints the built HTML for the chosen language using the same print styles as the résumé page.

For a local preview, run `npm ci`, then `npm run build` with Zola on your PATH and `npm run preview`. The preview serves the pages and PDF downloads. On macOS, the PDF renderer uses Google Chrome. Set `CHROME_BIN` to choose a different Chromium executable.
