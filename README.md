# Vinícius Neves Costa · CV

Bilingual résumé built with Zola 0.23.6 and Readable Resume. The root selects a language from the visitor’s saved choice or browser preferences. Share `/pt/` or `/en/` to link directly to one version.

Edit `content/pt/_index.md` and `content/_index.en.md`. Run `zola build`, then `python3 scripts/export-pdfs.py` with Chrome or Chromium installed, and commit both updated PDFs. Set `CHROME_BIN` to select another Chromium executable. Run `zola serve` for a local preview. Vercel builds from this repository.
