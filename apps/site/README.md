# Vinícius Neves Costa

Personal site built with Zola 0.23.6 and Serene. Edit articles in `content/blog`, projects in `content/projects`, and the introduction in `content/_index.md`.

Run `zola serve` for local development or `zola build` to generate `public/`. Vercel builds the site from this repository.

The gallery reads `data/photos.json`. To refresh it locally, set `UNSPLASH_ACCESS_KEY` and `UNSPLASH_USERNAME`, then run `node --experimental-strip-types scripts/fetch_unsplash.ts`.

The site code is MIT-licensed. All articles, images, photography and other authored content remain proprietary.
