# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal site for `gabrielsancho.dev`, built with Astro (static output, Portuguese only) and meant for GitHub Pages.

## Commands

- `npm run dev` — local server; `npm run build` — static build into `dist/`; `npm run preview` — serve `dist/`
- `npm run check` — type-check (CI runs it before building)
- `npm run pdf` — regenerate `public/curriculo.pdf` from `/curriculo/` (needs Chrome; override the path with `CHROME`). Run it after editing the résumé.

## Architecture

- `src/pages/` — one file per route. `[antiga].html.ts` emits redirects for the old site's URLs.
- `src/data/*.js` — list content of each page, imported as `dados`. Isolated texts live in the page markup.
- `src/layouts/` — `Base` (head, fonts, footer relief), wrapped by `Site` (home, 404) and `Projeto` (research pages). `curriculo.astro` is standalone.
- `src/components/diagramas/` — architecture diagrams, one variant per width (desktop, `Tablet`, `Celular`).
- `src/styles/` — `base.css` (tokens), `compartilhado.css` (classes used by several pages), `paginas/` (one per page).
- Breakpoints: desktop is the base, tablet `max-width: 1099px`, phone `max-width: 699px`. Some blocks exist in two versions (table and list) and CSS hides one: edit both.
- `src/telemetria/` — PostHog (EU), loaded only after the visitor answers the notice in `Telemetria.astro`. Off without `PUBLIC_POSTHOG_KEY` or outside `gabrielsancho.dev` (`PUBLIC_POSTHOG_LOCAL=1` at build time allows localhost). Keep `/privacidade/` in sync with what is collected.
- `public/` — copied as is (`CNAME`, icons, share images, résumé PDF).
- `_design/` — source design, not published. Don't edit `project/` by hand: it is a byte-for-byte copy of the canvas. Tokens in `base.css` mirror it.
- `_docs/` — planning and the previous résumés (reference only).

## Deployment

`.github/workflows/publicar.yml` builds and publishes only `dist/` on push to `master`. It requires Settings → Pages → Source: GitHub Actions; until that is switched, Pages would still serve the branch root, which has no `index.html`. Don't push without the user's go-ahead.
