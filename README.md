# Site e currículo de Vinícius Neves Costa

Este repositório reúne dois sites feitos com Zola. Cada um tem seu próprio conteúdo, tema e deploy na Vercel.

| Projeto | Código | Site |
| --- | --- | --- |
| Portfólio, artigos, projetos e fotografias | [apps/site](apps/site/) | [viniciusnevescosta.com](https://viniciusnevescosta.com/) |
| Currículo em português e inglês, com download em PDF | [apps/cv](apps/cv/) | [cv.viniciusnevescosta.com](https://cv.viniciusnevescosta.com/) |

## Rodar o site principal

Com [Zola 0.23.6](https://github.com/getzola/zola/releases/tag/v0.23.6) instalado, execute na raiz do repositório:

```sh
cd apps/site
zola serve
```

Abra [localhost:1111](http://localhost:1111). Os artigos ficam em `content/blog/`, os projetos em `content/projects/` e a apresentação em `content/_index.md`. A galeria usa os dados versionados em `data/photos.json`.

## Rodar o currículo

Use Zola 0.23.6 e Node.js 24. A partir da raiz, execute:

```sh
cd apps/cv
npm ci
npm run build
npm run preview
```

Abra [localhost:4181](http://localhost:4181). Edite `content/pt/_index.md` para português e `content/_index.en.md` para inglês. Rode `npm run build` novamente para ver as alterações. O botão de download gera o PDF a partir do HTML do idioma selecionado. No macOS, a prévia usa o Google Chrome instalado. A variável `CHROME_BIN` permite indicar outro executável Chromium.

## Publicação

A Vercel acompanha a branch `main` em dois projetos. O projeto `website` usa o diretório raiz `apps/site`, e o projeto `resume` usa `apps/cv`. Cada diretório contém seu próprio `vercel.json`.

## Licença

O código dos dois projetos está disponível sob a [licença MIT](LICENSE). Os temas [Serene](apps/site/themes/serene/LICENSE) e [Readable Resume](apps/cv/themes/readable-resume/LICENSE) mantêm os créditos e as licenças originais. Os artigos e fotografias do portfólio mantêm as [condições de uso do conteúdo](apps/site/CONTENT-LICENSE.txt).
