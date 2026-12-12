# 2. Design

Done with the `design-taste-frontend` skill (pre-flight check run) and reviewed with `impeccable` rules.

**Design read:** consumer drink landing page for Thai students, fresh and tropical, light and dark mode, plain HTML/CSS.
**Dials:** `DESIGN_VARIANCE 6`, `MOTION_INTENSITY 4`, `VISUAL_DENSITY 4`.

## Tokens (CSS variables in `styles.css`)
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f6f9f7` | `#0f1713` | Page (cool off-white, not cream) |
| `--surface` | `#ffffff` | `#17221c` | Cards, form |
| `--tint` | `#e7f2ec` | `#132019` | Alternate sections |
| `--ink` | `#14201a` | `#e6efe9` | Text |
| `--muted` | `#4e5c55` | `#a5b5ac` | Secondary text |
| `--accent` | `#1f7a4d` | `#5cc48a` | The one accent: coconut green |
| `--no` | `#a4442c` | `#ee8c70` | Cons icons, form errors only |

Shapes: pill buttons and nav links, 18px cards, 10px inputs.
Type: **Prompt** (headings) + **Sarabun** (body). Both support Thai.

## Layout: one layout family per section
1. Thin notice bar: "Student project, not official".
2. Sticky blurred navbar, 64px, one line on desktop, hamburger under 768px.
3. `#product`: asymmetric split hero, real front photo. Max 4 text elements.
4. `#details`: bento grid with the real nutrition-label photo and 4 stat tiles.
5. `#pros`: 2-column icon list, no cards.
6. `#cons`: narrow single column with dividers between rows.
7. `#review`: one featured quote + two side quotes.
8. `#buy`: 4 retailer tiles.
9. `#contact`: split text + form with inline errors.

## Motion (each one has a reason)
- Smooth scroll on nav clicks (the workshop requirement).
- Active nav link follows scroll (shows where you are).
- Fade-up reveal as sections enter (draws attention to new content).
- Button press feedback.
- All motion off under `prefers-reduced-motion`.
