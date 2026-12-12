# 2. Design (v2: 3D experience)

Brief from our studio: photoreal 3D bottle as the hero with smooth rotation, glass reflections and dynamic lighting; oversized bold type, textured backgrounds, scroll-driven storytelling, product showcases, ingredient highlights, characters, icons and micro-interactions. Built with Next.js, Tailwind CSS, React Three Fiber, GSAP ScrollTrigger and Framer Motion (`motion` package).

Our interpretation: "steam and spice particles" don't fit a cold coconut drink, so the hero uses **cool mist** and drifting **palm-leaf and coconut-flake** particles instead.

**Design read:** premium consumer drink landing page, Awwwards-style, for Thai students. **Dials:** variance 8, motion 7, density 3.

## Tokens (`app/globals.css`, Tailwind `@theme`)
| Token | Hex | Use |
|---|---|---|
| `jungle` / `jungle-2` / `jungle-3` | `#0b2a21` / `#0f3529` / `#154536` | Page, bands, giant type |
| `mint` | `#8fe3c8` | The accent (matches the bottle cap) |
| `pink` | `#f4b6bd` | Liposos variant only |
| `coconut` | `#f3f7ee` | Text |
| `warn` | `#ffb199` | Cons and form errors |

Type: Prompt 800 for oversized display, Sarabun for body (both self-hosted via `@fontsource`, both support Thai). Shapes: pill buttons, 28px cards. One dark theme for the whole page.

Textures: fixed film-grain overlay (SVG noise, `pointer-events:none`), woven palm-leaf pattern on alternate bands.

## The 3D bottle
`scripts/make-textures.py` reads each bottle photo, measures the silhouette row by row, and outputs (1) a lathe profile and (2) an "unwrapped" label texture. `components/BottleScene.tsx` spins that profile into a `LatheGeometry`, wraps the label around it, and adds a glossy clear shell, studio light panels (`Environment` + `Lightformer`, no HDR download), a pointer-following key light, contact shadow, mist and leaf particles. The scene only renders while the hero is on screen and falls back to the flat photo without WebGL.

## Sections
1. `#product`: full-bleed 3D scene, giant "COCO" behind it, headline, Original/Liposos switch.
2. `#details`: GSAP pinned horizontal story (4 sourced facts), then the two-bottle showcase with tilt cards, count-up label numbers and certification chips.
3. `#pros`: icon grid (Phosphor icons).
4. `#cons`: list plus "Coco" thinking.
5. `#review`: featured quote + two side quotes, Coco waving.
6. `#buy`: retailer tiles with hover lift.
7. `#contact`: form with inline errors, Coco waving.

## Motion and why
Hero letters rise in (first impression); bottle spins and tilts to the pointer (shows the product from all sides); story pins and pans (storytelling); numbers count up (draw the eye to label facts); tilt cards, hover lifts and press feedback (micro-interactions). Every animation turns off under `prefers-reduced-motion`.
