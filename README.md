# gabrielsancho.dev

Site pessoal de Gabriel Sancho, desenvolvedor mobile: trajetória, entregas e dois projetos de pesquisa sobre IA no
desenvolvimento, o Jornada Justa e o HTMAS. Estático, feito com [Astro](https://astro.build), em português e inglês.

## Rodar localmente

Requer Node 22.23.4 ou mais novo.

```
npm install
npm run dev
```

O site abre em <http://localhost:4321>.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Serve `dist/` |
| `npm run check` | Confere os tipos e a tradução: texto faltando em inglês é erro |
| `npm run links` | Confere links e âncoras de `dist/` |
| `npm run pdf` | Gera os PDFs do currículo (precisa do Chrome) |

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/pages/` | Rotas. Só escolhem a página; as de `en/` são as inglesas |
| `src/paginas/` | O corpo de cada página, um para os dois idiomas |
| `src/conteudo/` | Os textos, em `pt/` e `en/` |
| `src/i18n/` | Idioma da página e links entre idiomas |
| `src/components/`, `src/layouts/` | Cabeçalhos, diagramas e estrutura comum |
| `src/styles/` | Tokens, classes compartilhadas e estilos por página |
| `src/telemetria/` | Medição com PostHog, que respeita a escolha do visitante |
| `public/` | Arquivos copiados como estão: ícones, imagens de compartilhamento e PDFs |
| [`_design/`](_design/README.md) | Design das páginas, logo e identidade visual |
| [`_docs/planejamento.md`](_docs/planejamento.md) | Páginas, decisões e passos para publicar |

Para mudar um texto, edite o arquivo da página em `src/conteudo/pt/` e o par dele em `src/conteudo/en/`.

## Publicação

Cada pull request é conferido (tipos, build e links), e cada push na `master` publica `dist/` no GitHub Pages, por
[`publicar.yml`](.github/workflows/publicar.yml).
