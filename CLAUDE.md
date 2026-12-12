# CLAUDE.md

Guidance for coding agents working in this repo.

## What this is
A one-page product ad for Malee Coco 100% coconut water. KMITL "Agentic Software" workshop. Student project, **not** an official Malee site.

## Stack
- Plain `index.html`, `styles.css`, `script.js`. No framework, no build step.
- Deployed by GitHub Pages from the `main` branch root.

## Rules
- Exactly 7 sections, in order, with these ids: `product`, `details`, `pros`, `cons`, `review`, `buy`, `contact`. The navbar links to each with `href="#id"`.
- Smooth scrolling via CSS `scroll-behavior: smooth`; respect `prefers-reduced-motion`.
- Keep the "student project, not affiliated with Malee Group" disclaimer visible in the footer and the hero.
- Images: only our own SVG illustrations in `assets/`. Never hotlink or copy brand photos or logos.
- Facts must come from `docs/01-research.md`. Don't invent numbers.
- Reviews are our team's own opinions, labelled as such. Never write fake customer reviews.
- Buy links go to real retailers, open in a new tab with `rel="noopener"`. No payment forms.
- Colors and fonts come from the CSS variables in `docs/02-design.md`.
- Mobile first. Must work at 360 px wide.

## Check before committing
- `bash tests/check.sh` passes.
- Every nav link scrolls to its section and the heading isn't hidden under the navbar.
