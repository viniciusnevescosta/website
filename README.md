Source code for my personal website, bilingual résumé, and study notes.

| Project | Source | Live site |
| --- | --- | --- |
| Portfolio, articles, and photography | [apps/site](apps/site/) | [viniciusnevescosta.com](https://viniciusnevescosta.com/) |
| Résumé with PDF downloads | [apps/cv](apps/cv/) | [Português](https://cv.viniciusnevescosta.com/pt/) · [English](https://cv.viniciusnevescosta.com/en/) |
| Study notes | [apps/notes](apps/notes/) | [notes.viniciusnevescosta.com](https://notes.viniciusnevescosta.com/) |

## Portfolio

Install [Zola 0.23.6](https://github.com/getzola/zola/releases/tag/v0.23.6), then run these commands from the repository root.

```sh
cd apps/site
zola serve
```

Open [localhost:1111](http://localhost:1111). Edit the homepage in `content/_index.md`, articles in `content/blog/`, and projects in `content/projects/`. The photo gallery reads from `data/photos.json`. See the [portfolio README](apps/site/README.md) for instructions on editing the Serene theme with Tailwind CSS.

## Résumé

Install Zola 0.23.6 and Node.js 24. From the repository root, run the following commands.

```sh
cd apps/cv
npm ci
npm run build
npm run preview
```

Open [localhost:4181](http://localhost:4181). Edit `content/pt/_index.md` for Portuguese or `content/_index.en.md` for English, then run `npm run build` again. Each PDF is generated from the selected language’s HTML and print styles when a visitor clicks the download button. On macOS, the local preview uses Google Chrome. Set `CHROME_BIN` to use another Chromium executable.

## Study notes

The notes use Quartz 5.4.2. With Node.js 26 and npm installed, run these commands from the repository root.

```sh
cd apps/notes
npm ci
npx quartz plugin install
npx quartz build --serve
```

Open [localhost:8080](http://localhost:8080). Write notes in `content/` and edit site settings in `quartz.config.yaml`.

## Deployment

Each site deploys from `main` through its own Vercel project and has a `vercel.json` in its project directory.

| Vercel project | Root directory |
| --- | --- |
| `website` | `apps/site` |
| `resume` | `apps/cv` |
| `study-notes` | `apps/notes` |

## Git history

Before the monorepo, each site lived at the root of its own repository. The résumé's former branches are available under `history/cv/<branch>`, and the original notes branch is tagged `history/notes/main`. Use the paths from the original repositories when looking up older changes.

```sh
git log history/cv/main -- content/pt/_index.md
git log history/notes/main -- content/
```

## License

The code for all three sites is available under the [MIT License](LICENSE). [Serene](apps/site/themes/serene/LICENSE), [Readable Resume](apps/cv/themes/readable-resume/LICENSE), and [Quartz](apps/notes/LICENSE.txt) retain their original license notices. The portfolio’s articles and photographs are covered by its [content license](apps/site/CONTENT-LICENSE.txt).
