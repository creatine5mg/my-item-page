# CLAUDE.md

Guidance for coding agents working in this repo.

## What this is
A one-page product ad for Malee Coco 100% coconut water. KMITL "Agentic Software" workshop. Student project, **not** an official Malee site.

## Stack
- Plain `index.html`, `styles.css`, `script.js`. No framework, no build step.
- Deployed by GitHub Pages from the `main` branch root.

## Design system
Use these skills for any design or test work:
- `/anthropic-skills:design-taste-frontend`: design read, dials, anti-slop pre-flight check
- `/anthropic-skills:impeccable`: polish, hierarchy, accessibility, responsive review
- `/anthropic-skills:playwright-cli`: browser tests and screenshots

Design read: consumer drink landing page for Thai students, fresh and tropical, light and dark mode.
Dials: `DESIGN_VARIANCE 6`, `MOTION_INTENSITY 4`, `VISUAL_DENSITY 4`.
Tokens live as CSS variables at the top of `styles.css` (see `docs/02-design.md`). One accent (coconut green), one radius system (pill buttons, 18px cards).

**Use real images of the product from the internet.**
- Source: Open Food Facts product photos (CC BY-SA 3.0). Credit them on the page with a link to the product page.
- Prefer official brand or retailer sources when the license allows; otherwise Open Food Facts.
- Every remote image has `alt`, `width`/`height`, and falls back to `assets/bottle.svg` if it fails to load.

## Rules for all work

1. **Never invent data.** Every fact, number, price, store or review must come from a source in `docs/01-research.md` or from our team. If something isn't verified, mark it `TODO: verify` (as an HTML comment in markup, inline in docs) and list it in `docs/04-test.md`. Don't ship guesses as facts.
2. Exactly 7 sections, in order, with these ids: `product`, `details`, `pros`, `cons`, `review`, `buy`, `contact`. The navbar links to each with `href="#id"`.
3. Smooth scrolling via CSS `scroll-behavior: smooth`; respect `prefers-reduced-motion`.
4. Keep the "student project, not affiliated with Malee Group" notice visible (top banner and footer).
5. Reviews are our team's own opinions, labelled as such. Never write fake customer reviews.
6. Buy links go to real retailers, open in a new tab with `rel="noopener"`. No payment forms.
7. No em dashes in visible copy. Mobile first; must work at 360 px wide.

## Check before committing
- `bash tests/check.sh` passes (it also lists open `TODO: verify` items).
- `node tests/browser-test.mjs index.html` passes (Playwright, desktop + mobile, light + dark).
