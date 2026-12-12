# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is
A one-page product ad for Malee Coco 100% coconut water, built for the KMITL "Agentic Software" workshop. Student project, **not** an official Malee site. The workshop grades the path as well as the page: research, design, CLAUDE.md, plan, build, test, publish (see `docs/01..05`). Keep those docs in step with the code, especially the results table in `docs/04-test.md`.

## Stack and commands
Next.js (App Router, `output: "export"`), Tailwind CSS v4, React Three Fiber + drei, GSAP ScrollTrigger, Framer Motion (`motion` package, import from `motion/react`), Phosphor icons. Fonts self-hosted with `@fontsource`.

- Dev: `npm run dev` → http://localhost:3000
- Build: `npm run build` → static site in `out/`. On GitHub Pages the workflow sets `BASE_PATH=/my-item-page`; use `asset()` from `lib/data.ts` for every file under `public/` so paths work with and without it.
- Static checks: `bash tests/check.sh` (also lists open `TODO: verify` items; runs in CI before every deploy).
- Browser test: `npm run build && node tests/browser-test.mjs` (Playwright; set `CHROME_PATH` if Playwright's Chromium isn't installed). Overwrites `tests/screenshots/`.
- Textures: `python3 scripts/make-textures.py public/images/bottle-<name>-v2.png <name>` turns a bottle photo into `public/textures/label-<name>.webp` + `profile-<name>.json` for the 3D bottle.
- Deploy: push to `main`; `.github/workflows/deploy.yml` builds and publishes to https://creatine5mg.github.io/my-item-page/

## Design system
Use these skills for any design or test work:
- `/anthropic-skills:design-taste-frontend`: design read, dials, anti-slop pre-flight check
- `/anthropic-skills:impeccable`: polish, hierarchy, accessibility, responsive review
- `/anthropic-skills:playwright-cli`: browser tests and screenshots

Design read: premium consumer drink landing page, Awwwards-style. Dials: variance 8, motion 7, density 3. Tokens are in the `@theme` block of `app/globals.css` (see `docs/02-design.md`): one dark jungle theme, mint accent, pink only for the Liposos variant. Oversized Prompt 800 display type, Sarabun body. No em dashes in visible copy.

**Use real images of the product.** The two bottle photos in `public/images/` were supplied by our studio and are used only to identify the product; keep the trademark note in the footer. The 3D bottle is built from them, not from a downloaded model.

## Rules for all work

1. **Never invent data.** Every fact, number, price, store or review must come from a source in `docs/01-research.md` or from our team. All page facts live in `lib/data.ts` with a source comment. If something isn't verified, mark it `TODO: verify` and list it in `docs/04-test.md`.
2. Exactly 7 nav targets, in order: `product`, `details`, `pros`, `cons`, `review`, `buy`, `contact` (the `sections` array in `lib/data.ts` drives the navbar). Each target is an element with that `id` and `scroll-margin-top` clears the 64px navbar.
3. Smooth scrolling via CSS `scroll-behavior: smooth`. Every animation (CSS, Motion, GSAP, the 3D spin) must turn off under `prefers-reduced-motion`.
4. Keep the "student project, not affiliated with Malee Group" notice visible (top bar and footer).
5. Reviews are our team's own opinions, labelled as such. Never write fake customer reviews.
6. Buy links go to real retailers, written `target="_blank" rel="noopener"`. No payment forms or carts.
7. Mobile first. Must work at 360 px wide with no sideways scroll.

## How the pieces fit
- `app/page.tsx` holds the selected bottle (`original` | `liposos`) and renders the sections in order.
- `components/Hero.tsx`: full-bleed `BottleScene` behind the text (loaded with `next/dynamic`, `ssr: false`), WebGL check + error boundary falling back to the flat photo, and the scene pauses (`frameloop="never"`) when the hero is off screen. The canvas reads pointer events from the whole hero section via `eventSource`.
- `components/BottleScene.tsx`: lathe bottle with label texture, glossy shell, `Environment` built from `Lightformer`s (no HDR download), pointer light, mist and leaf/flake particles.
- `components/Story.tsx`: GSAP `matchMedia` pin + horizontal pan only on ≥768px with motion allowed; otherwise a plain stack.
- `components/Nav.tsx`: sticky header `.nav`; links in `ul.nav__links` (desktop and mobile menus both use that class; tests click the visible one); `.nav__toggle` opens the mobile menu.
- `components/Coco.tsx`: the SVG mascot (poses `wave`, `think`).

## Before committing
`bash tests/check.sh` passes, and after layout, nav or 3D changes `npm run build && node tests/browser-test.mjs` passes too.
