# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static personal site (portfolio + résumé) served by GitHub Pages from the `master` branch root, on the custom domain `gabrielsancho.dev` (`CNAME`). There is no build step, package manager, linter or test suite: files are served as-is. Vue 2 and axios are vendored as minified files in `assets/js/`; showdown is loaded from a CDN.

## Running locally

Pages fetch `README.md` / `portfolio.json` over XHR, so open them through an HTTP server, not `file://`:

```powershell
python -m http.server 8000
```

## Architecture

- **`index.html`** — the landing page, hand-written static HTML (mostly Portuguese). `assets/js/main.js` renders skill "balls" from each `.skill` element's `level` attribute (0–5).
- **`portfolio.html`** — a Vue 2 app that fetches `portfolio.json` and renders sections → cards → modals. To add or edit a project, edit `portfolio.json` (an array of sections, each with `items` holding `title`, `description`, `info` (key → text), `href`, `repo`, `mainPicture`); the HTML doesn't need to change.
- **The résumé lives in the README files.** `README.md` (English) and `README.PT_BR.md` (Portuguese) are the single source of truth for the résumé content. The `curriculum*.html` pages hold no content: `assets/js/print_curriculum.js` (EN) / `print_curriculum_pt.js` (PT) fetch the matching README, convert it with showdown, and inject it into `#print-view`.
  - `curriculum.html` / `curriculum_pt.html` — styled view with Home/Print/language buttons (`print_curriculum.css`).
  - `curriculum_raw.html` / `curriculum_raw_pt.html` — bare print layout (`print_curriculum_raw.css`).
  - Opening any of them with `#print` calls `window.print()` once all images have loaded (the README's first line links to `curriculum.html#print`).
  - Keep the two README files in sync when updating the résumé.
- Shared design tokens are in `assets/css/variables.css`.
