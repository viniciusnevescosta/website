# Site, currículo e notas de Vinícius Neves Costa

Este repositório reúne o portfólio e o currículo feitos com Zola, além das notas de estudo em Quartz. Cada site tem seu próprio conteúdo, tema e deploy na Vercel.

| Projeto | Código | Site |
| --- | --- | --- |
| Portfólio, artigos, projetos e fotografias | [apps/site](apps/site/) | [viniciusnevescosta.com](https://viniciusnevescosta.com/) |
| Currículo em português e inglês, com download em PDF | [apps/cv](apps/cv/) | [cv.viniciusnevescosta.com](https://cv.viniciusnevescosta.com/) |
| Notas de estudo em Quartz | [apps/notes](apps/notes/) | [notes.viniciusnevescosta.com](https://notes.viniciusnevescosta.com/) |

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

## Rodar as notas

Com Node.js 26 e npm instalados, execute a partir da raiz:

```sh
cd apps/notes
npm ci
npx quartz plugin install
npx quartz build --serve
```

Abra [localhost:8080](http://localhost:8080). As notas ficam em `content/` e a configuração do Quartz em `quartz.config.yaml`.

## Publicação

A Vercel acompanha a branch `main` em três projetos. Os diretórios raiz são `apps/site` para `website`, `apps/cv` para `resume` e `apps/notes` para `study-notes`. Cada diretório contém seu próprio `vercel.json`.

## Histórico

Os commits anteriores à migração usam os caminhos originais. Para consultar uma versão antiga do currículo ou das notas, use as tags `history/cv/<branch>` e `history/notes/main`. Por exemplo:

```sh
git log history/cv/main -- content/pt/_index.md
git log history/notes/main -- content/
```

## Licença

O código dos três projetos está disponível sob a [licença MIT](LICENSE). O [Quartz](apps/notes/LICENSE.txt) e os temas [Serene](apps/site/themes/serene/LICENSE) e [Readable Resume](apps/cv/themes/readable-resume/LICENSE) mantêm os créditos e as licenças originais. Os artigos e fotografias do portfólio mantêm as [condições de uso do conteúdo](apps/site/CONTENT-LICENSE.txt).
