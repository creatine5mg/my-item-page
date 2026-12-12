# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is
A one-page product ad for Malee Coco 100% coconut water, built for the KMITL "Agentic Software" workshop. Student project, **not** an official Malee site. The workshop grades the path as well as the page: research, design, CLAUDE.md, plan, build, test, publish (see `docs/01..05`). Keep those docs in step with the code, especially the results table in `docs/04-test.md`.

## Stack and commands
Plain `index.html`, `styles.css`, `script.js`, `assets/bottle.svg`. No framework, no build step. Deployed by GitHub Pages from the `main` branch root (`docs/05-publish.md`).

- Run locally: `python3 -m http.server` then http://localhost:8000 (or open `index.html` directly).
- Static checks: `bash tests/check.sh` (repo root; grep-based, fast). Also lists open `TODO: verify` items.
- Browser test: `npm i playwright` once (`node_modules/` is gitignored), then `node tests/browser-test.mjs index.html`. Runs desktop 1280 px and mobile 375 px, light and dark. Clicks every nav link and checks the section lands under the navbar, active link, no broken images, no horizontal overflow, form errors, no JS errors. It **overwrites** `tests/screenshots/*.png`, so commit those only when the page changed.

## Design system
Use these skills for any design or test work:
- `/anthropic-skills:design-taste-frontend`: design read, dials, anti-slop pre-flight check
- `/anthropic-skills:impeccable`: polish, hierarchy, accessibility, responsive review
- `/anthropic-skills:playwright-cli`: browser tests and screenshots

Design read: consumer drink landing page for Thai students, fresh and tropical, light and dark mode.
Dials: `DESIGN_VARIANCE 6`, `MOTION_INTENSITY 4`, `VISUAL_DENSITY 4`.
Tokens are CSS variables at the top of `styles.css` (light, plus dark under `prefers-color-scheme`), documented in `docs/02-design.md`. One accent (coconut green). Pill buttons, 18px cards. Headings in Prompt, body in Sarabun. No em dashes in visible copy.

**Use real images of the product from the internet.**
- Source: Open Food Facts product photos (CC BY-SA 3.0). Credit them on the page with a link to the product page and the license.
- Prefer official brand or retailer photos when their license allows reuse; otherwise Open Food Facts.
- Every remote `<img>` has `alt`, `width`/`height` and `data-fallback="assets/bottle.svg"`; `script.js` swaps in the fallback and its caption if the photo fails to load.

## Rules for all work

1. **Never invent data.** Every fact, number, price, store or review must come from a source in `docs/01-research.md` or from our team. If something isn't verified, mark it `TODO: verify` (HTML comment in markup, comment in JS, inline in docs) and list it in `docs/04-test.md`. Don't ship guesses as facts.
2. Exactly 7 sections, in order, with these ids: `product`, `details`, `pros`, `cons`, `review`, `buy`, `contact`, each written as `<section id="..."` (check.sh greps for that exact form). The navbar links to each with `href="#id"`.
3. Keep the "student project, not affiliated with Malee Group" notice visible (top notice bar and footer).
4. Reviews are our team's own opinions, labelled as such. Never write fake customer reviews.
5. Buy links go to real retailers, written exactly `target="_blank" rel="noopener"` (check.sh matches that string). No payment forms.
6. Mobile first. Must work at 360 px wide.

## How the pieces fit
- Navbar: `.nav` (sticky, height `--nav-h`) → `.nav__toggle` hamburger → `ul.nav__links#nav-links`. Below 768 px the list is hidden and `script.js` toggles `.open` and `aria-expanded`; clicking a link closes it. The browser test depends on these class names.
- Smooth scroll is pure CSS (`scroll-behavior: smooth`, off under `prefers-reduced-motion`). Headings clear the navbar via `.section { scroll-margin-top: var(--nav-h) }`. If the navbar height changes, change `--nav-h`.
- `script.js` observers: one sets `.active` on the nav link for the section in view; one adds `.in` to `.reveal` elements for the fade-up (CSS only animates when `html.js` is set and motion is allowed).
- Contact form has no backend: it validates inline, then opens a `mailto:` URL. `studio@example.com` is a `TODO: verify` placeholder in both `index.html` and `script.js`.

## Before committing
`bash tests/check.sh` passes, and after layout or nav changes `node tests/browser-test.mjs index.html` passes too.
