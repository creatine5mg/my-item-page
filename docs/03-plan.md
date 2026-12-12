# 3. Plan

| # | Step | Done when |
|---|---|---|
| 1 | Scaffold `index.html`, `styles.css`, `script.js` | Page loads with no console errors |
| 2 | Navbar (sticky, 7 links, mobile hamburger) | Links visible at 360 px and 1280 px |
| 3 | Product hero with SVG bottle in `assets/bottle.svg` | Illustration renders, disclaimer visible |
| 4 | Details spec cards from research table | Numbers match `01-research.md` |
| 5 | Pros and Cons lists | 4+ items each |
| 6 | Review cards (team opinions) | Labelled as team reviews |
| 7 | Buy buttons to real retailers | All links return a page, open in new tab |
| 8 | Contact (mailto form) | Opens the mail app with subject filled |
| 9 | Smooth scroll, active link, reduced motion | Manual + automated check pass |
| 10 | Tests (`tests/check.sh`, browser screenshots) | All pass, see `04-test.md` |
| 11 | Publish to GitHub Pages | Live URL works, see `05-publish.md` |

Prompts we used with the agent are kept short and point at `CLAUDE.md` and these docs, so the agent builds from the spec instead of guessing.

## Rework 1 (new CLAUDE.md rules)
Added the Design system section and "never invent data" rule to CLAUDE.md, then: swapped the illustration for real Open Food Facts photos, redesigned with design-taste-frontend (new palette, bento details, featured review, dark mode, reveal motion), removed unsourced claims, marked placeholders `TODO: verify`, moved tests to Playwright.

## Rework 2 (3D experience, Next.js)
| # | Step | Done when |
|---|---|---|
| 1 | Next.js static export + Tailwind v4 + R3F + GSAP + motion | `npm run build` makes `out/` |
| 2 | Read label facts from our two bottle photos into research | Table in `01-research.md` |
| 3 | Make 3D-ready textures from the photos (`scripts/make-textures.py`) | Label wraps the lathe bottle |
| 4 | Hero: 3D bottle, lighting, mist and leaf particles, variant switch | Spins and tilts, falls back without WebGL |
| 5 | Scroll story, showcase, ingredient count-ups | Pins on desktop, stacks on mobile |
| 6 | Pros, Cons, Review, Buy, Contact with icons, Coco mascot, micro-interactions | All 7 nav links land correctly |
| 7 | Tests + GitHub Actions deploy | check.sh and Playwright pass, Pages deploys |
