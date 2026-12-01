# Planejamento do novo site

## Páginas

| Rota | Página | Pranchetas em `_design/project/` |
|---|---|---|
| `/` | Início | `Inicio`, `InicioTablet`, `InicioMobile` |
| `/about/` | Portfólio | `Main`, `HomeTablet`, `HomeMobile` |
| `/jornada-justa/` | Experimento | `Jornada*` |
| `/jornada-justa/app/` | O app | `JornadaApp*` |
| `/jornada-justa/produto/` | Produto e design | `JornadaProduto*` |
| `/htmas/` | Experimento | `Htmas*` |
| `/htmas/app/` | O app | `HtmasApp*` |
| `/htmas/arquitetura/` | Arquitetura | `HtmasArq*` |
| `/curriculo/` e `/curriculo.pdf` | Currículo | `Curriculo` |
| 404 | Não encontrada | `NaoEncontrada*` |

## Decidido

- Astro, com saída estática.
- `assetlinks.json` sai do projeto e do histórico.

## Adotado na implementação, a confirmar

- Publicação por GitHub Actions, enviando só `dist/`.
- Sem link para inglês até existir a tradução.
- PDF do currículo gerado a partir da página.
- URLs antigas redirecionam para as novas.
- Sem AdSense.
- LinkedIn `/in/sancho41`, como no design.
- Fontes hospedadas no próprio site.

## Para publicar

1. Remover o `assetlinks.json` do remoto. Ele só existe em `e933597` e `bec107a`, na `origin/master`.
   A `master` local (`d2a89c8`) é o mesmo conteúdo sem ele, então basta substituir a remota por ela.
2. Trocar Settings → Pages → Source para GitHub Actions e conferir o domínio e o HTTPS.
3. Levar esta branch para a `master`.
