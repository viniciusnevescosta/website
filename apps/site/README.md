# Vinícius Neves Costa

Personal site built with Zola 0.23.6 and the Serene theme, styled with Tailwind CSS. Edit articles in `content/blog`, projects in `content/projects`, and the introduction in `content/_index.md`.

Run `zola serve` for local development or `zola build` to generate `public/`. The compiled stylesheet is checked in so both commands work with Zola alone.

To edit the theme, run `npm ci` in this directory. Its Tailwind sources are in `themes/serene/styles/` and its templates in `themes/serene/templates/`. Run `npm run styles -- --watch` alongside `zola serve` while editing. Commit the updated `themes/serene/static/main.css` with your changes. Vercel runs `npm run build` to compile Tailwind before Zola.

The gallery reads `data/photos.json`. To refresh it locally, set `UNSPLASH_ACCESS_KEY` and `UNSPLASH_USERNAME`, then run `node --experimental-strip-types scripts/fetch_unsplash.ts`.

The site code is MIT-licensed. All articles, images, photography and other authored content remain proprietary.
