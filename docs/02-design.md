# 2. Design

**Mood:** fresh, tropical, clean. Think "cold coconut on a hot Bangkok afternoon".

## Palette
| Token | Hex | Use |
|---|---|---|
| `--leaf` | `#1f6f4a` | Navbar, headings, primary buttons |
| `--leaf-dark` | `#134a31` | Hover, footer |
| `--husk` | `#8a5a2b` | Accents, small labels |
| `--cream` | `#fbf7ef` | Page background |
| `--water` | `#e8f6f1` | Alternate section background |
| `--ink` | `#1d2320` | Body text |

Contrast: `--leaf` on `--cream` and white on `--leaf` both pass WCAG AA.

## Type
- Headings: **Prompt** (Google Fonts, supports Thai if we add Thai copy later)
- Body: **Sarabun**
- Fallback: system sans-serif

## Layout (single page, top to bottom)
1. Sticky navbar: logo text left, 7 links right, hamburger under 760 px.
2. `#product`: hero with SVG bottle illustration and tagline.
3. `#details`: spec cards (size, kcal, sugar, potassium, ingredients, sourcing).
4. `#pros`: green check list.
5. `#cons`: honest list, muted color.
6. `#review`: 3 team review cards with stars.
7. `#buy`: retailer buttons that open real stores in a new tab.
8. `#contact`: studio email and a simple mailto form.
9. Footer: "Student project, not affiliated with Malee Group" disclaimer.

## Interaction
- `scroll-behavior: smooth` in CSS, plus `scroll-margin-top` so the sticky navbar doesn't cover headings.
- Active nav link highlights as you scroll (IntersectionObserver).
- `prefers-reduced-motion` turns smooth scrolling off.
