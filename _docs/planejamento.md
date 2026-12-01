# Planejamento

## Páginas

Cada rota existe também em inglês, com o prefixo `/en`. A 404 é uma só, nos dois idiomas.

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
| `/curriculo/` | Currículo, sem link no site | `Curriculo` |
| `/privacidade/` | Privacidade | sem prancheta |
| 404 | Não encontrada | `NaoEncontrada*` |

## Decisões

- Astro, com saída estática. O GitHub Actions publica só `dist/`.
- Português e inglês. As capturas de tela e as imagens de compartilhamento ficam em português.
- O currículo cita empresas reais, e o restante do site não. Os PDFs saem das páginas.
- Fontes hospedadas no próprio site, sem anúncios.
- Telemetria com PostHog, só depois da resposta ao aviso.

## Para publicar

1. Substituir a `master` e as tags `1.0` e `1.1` do remoto pelas locais, com force push. Não traga o histórico
   remoto para cá.
2. Trocar Settings → Pages → Source para GitHub Actions e conferir o domínio.
3. Levar a `design/site-redesign` para a `master`.
4. Ligar Enforce HTTPS.
