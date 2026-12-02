# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal site for `gabrielsancho.dev`, built with Astro (static output, Portuguese and English) and meant for GitHub Pages.

## Commands

- `npm run dev` — local server; `npm run build` — static build into `dist/`; `npm run preview` — serve `dist/`
- `npm run check` — type-check (CI runs it before building; a missing English text is a type error). `npm run links` — check internal links and anchors in `dist/`
- `node _design/identidade/gerar.mjs` — regenerate the brand pieces, icons and favicon (needs Chrome). Copy the changed icons to `public/` by hand.
- `.claude/launch.json` has `site` (dev, 4321) and `build` (preview of `dist/`, 4322).
- `npm run pdf` — regenerate `public/curriculo.pdf` and `curriculo-en.pdf` from the résumé pages (needs Chrome; override the path with `CHROME`). Run it after editing the résumé.

## Architecture

- `src/pages/` — thin routes; `en/` mirrors the Portuguese ones with the same slugs. `[antiga].html.ts` emits redirects. The page bodies are in `src/paginas/`, shared by both languages. The landing page has no links, so "home" and "back" links point to `/about/`.
- `src/conteudo/pt/` and `src/conteudo/en/` — every text. The English file is typed as `typeof pt`: edit both together. Don't put text in markup or colours in text data.
- `src/i18n/` — the language comes from the URL (`idiomaDe`). Build internal links with `rota(idioma, caminho)`. Section ids are the same in both languages. The 404 is a single file.
- `src/layouts/` — `Base` (head, fonts, footer relief), wrapped by `Site` (about, 404) and `Projeto` (research pages). The landing page (`index.astro`, symbol only, no links) uses `Base` directly with `capa`, which drops the skip link and turns the relief into a background. `curriculo.astro` is standalone.
- `src/components/diagramas/` — architecture diagrams, one variant per width (desktop, `Tablet`, `Celular`).
- `src/styles/` — `base.css` (tokens), `compartilhado.css` (classes used by several pages), `paginas/` (one per page).
- Breakpoints: desktop is the base, tablet `max-width: 1099px`, phone `max-width: 699px`. Some blocks exist in two versions (table and list) and CSS hides one: edit both.
- `src/telemetria/` — PostHog (EU), loaded only after the visitor answers the notice in `Telemetria.astro`. Off without `PUBLIC_POSTHOG_KEY` or outside `gabrielsancho.dev` (`PUBLIC_POSTHOG_LOCAL=1` at build time allows localhost). Keep `/privacidade/` in sync with what is collected. Cloudflare proxies the domain and injects its own Web Analytics, which the page also describes. The key comes from `.env` locally and from a repository variable in CI; `scripts/configurar-posthog.ps1` sets both.
- `public/` — copied as is (`CNAME`, icons, share images, résumé PDF).
- `_design/` — source design, not published. Don't edit `project/` by hand: it is a byte-for-byte copy of the canvas. Tokens in `base.css` mirror it. To change the design, edit the canvas (link and version in `_design/README.md`), then copy it here and update the version.
- `_docs/` — planning.

## Conventions

- Name classes by meaning, in Portuguese; no numbered names.
- The résumé is published but not linked: don't add links to it on other pages. It is also kept out of search engines (`noindex`, left out of the sitemap, PDFs disallowed in `robots.txt`).
- Name real employers and their products only in the résumé; elsewhere use generic terms ("instituição financeira", "app de benefícios").
- Brand is Apuro ("Noite verde e menta"). Use menta only in points; code highlighting (`CodigoKotlin.astro`) is the exception. Use the reduced symbol below 48 px. Rules in `_design/identidade/manual.html`.
- Respect `prefers-reduced-motion` in any animation or scrolling.
- Git may have no `user.name`/`user.email` here. Reuse the author of the last commit for that one command; don't change the config.

## Deployment

`.github/workflows/publicar.yml` checks pull requests and publishes only `dist/` on push to `master`. It requires Settings → Pages → Source: GitHub Actions; until that is switched, Pages would still serve the branch root, which has no `index.html`. Steps and their order are in `_docs/planejamento.md`: the remote `master` and tags must first be replaced by the local ones, whose history was rewritten, so never merge, pull or fetch tags from `origin`. Don't push without the user's go-ahead.
