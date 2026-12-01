# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal site for `gabrielsancho.dev`, built with Astro (static output, Portuguese only) and meant for GitHub Pages.

## Commands

- `npm run dev` — local server; `npm run build` — static build into `dist/`; `npm run preview` — serve `dist/`
- `npm run check` — type-check (CI runs it before building)
- `node _design/identidade/gerar.mjs` — regenerate the brand pieces, icons and favicon (needs Chrome). Copy the changed icons to `public/` by hand.
- `.claude/launch.json` has `site` (dev, 4321) and `build` (preview of `dist/`, 4322).
- `npm run pdf` — regenerate `public/curriculo.pdf` from `/curriculo/` (needs Chrome; override the path with `CHROME`). Run it after editing the résumé.

## Architecture

- `src/pages/` — one file per route. `[antiga].html.ts` emits redirects for the old site's URLs. The landing page has no links, so "home" and "back" links point to `/about/`.
- `src/data/*.js` — list content of each page, imported as `dados`. Isolated texts live in the page markup.
- `src/layouts/` — `Base` (head, fonts, footer relief), wrapped by `Site` (about, 404) and `Projeto` (research pages). The landing page (`index.astro`, symbol only, no links) uses `Base` directly with `capa`, which drops the skip link and turns the relief into a background. `curriculo.astro` is standalone.
- `src/components/diagramas/` — architecture diagrams, one variant per width (desktop, `Tablet`, `Celular`).
- `src/styles/` — `base.css` (tokens), `compartilhado.css` (classes used by several pages), `paginas/` (one per page).
- Breakpoints: desktop is the base, tablet `max-width: 1099px`, phone `max-width: 699px`. Some blocks exist in two versions (table and list) and CSS hides one: edit both.
- `src/telemetria/` — PostHog (EU), loaded only after the visitor answers the notice in `Telemetria.astro`. Off without `PUBLIC_POSTHOG_KEY` or outside `gabrielsancho.dev` (`PUBLIC_POSTHOG_LOCAL=1` at build time allows localhost). Keep `/privacidade/` in sync with what is collected. The key comes from `.env` locally and from a repository variable in CI; `scripts/configurar-posthog.ps1` sets both.
- `public/` — copied as is (`CNAME`, icons, share images, résumé PDF).
- `_design/` — source design, not published. Don't edit `project/` by hand: it is a byte-for-byte copy of the canvas. Tokens in `base.css` mirror it. To change the design, edit the canvas (link and version in `_design/README.md`), then copy it here and update the version.
- `_docs/` — planning and the previous résumés (reference only).

## Conventions

- Name real employers and their products only in the résumé; elsewhere use generic terms ("instituição financeira", "app de benefícios").
- Brand is Apuro ("Noite verde e menta"). Use menta only in points; code highlighting (`CodigoKotlin.astro`) is the exception. Use the reduced symbol below 48 px. Rules in `_design/identidade/manual.html`.
- Respect `prefers-reduced-motion` in any animation or scrolling.
- Git may have no `user.name`/`user.email` here. Reuse the author of the last commit for that one command; don't change the config.

## Deployment

`.github/workflows/publicar.yml` builds and publishes only `dist/` on push to `master`. It requires Settings → Pages → Source: GitHub Actions; until that is switched, Pages would still serve the branch root, which has no `index.html`. Steps and their order are in `_docs/planejamento.md`: the remote `master` must first be replaced by the local one, which has `assetlinks.json` removed from its history, so never merge or pull `origin/master`. Don't push without the user's go-ahead.
