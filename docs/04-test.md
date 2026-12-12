# 4. Test

| Test | Command | Result (2026-12-12) |
|---|---|---|
| Static checks on the source: 7 sections, nav entries, smooth scroll, reduced motion, disclaimer, safe external links, alt text, no em dashes, static export. Lists open `TODO: verify` items. | `bash tests/check.sh` | 22/22 pass |
| Playwright on the static build: desktop 1440, mobile 390, and desktop with reduced motion. 3D hero renders (or falls back), every nav link lands its section right under the navbar, no sideways scroll, form errors, no JS errors. | `npm run build && node tests/browser-test.mjs` | 33/33 pass |

Screenshots: `tests/screenshots/`. Our CI renders WebGL in software (SwiftShader), which is too slow to animate smooth scrolling, so landing positions are checked with instant jumps; smooth scrolling itself is checked statically. The GitHub Pages workflow runs `tests/check.sh` before every deploy.

## Open `TODO: verify` items (fix before hand-in)
- [ ] Replace the 3 placeholder reviews with our real taste test (`lib/data.ts`)
- [ ] Replace `studio@example.com` with our real email (`lib/data.ts`)
- [ ] Find the Original bottle's full ingredient list (`lib/data.ts`)

## Manual checklist on the live URL
- [ ] 3D bottle spins, tilts with the pointer, Original/Liposos switch works
- [ ] Story pins and slides sideways on desktop; stacks on a phone
- [ ] Each navbar link slides smoothly to its section
- [ ] Buy tiles open real stores in a new tab
