# 4. Test

## Automated
| Test | Command | Result (2026-12-12) |
|---|---|---|
| Static checks: 7 sections in order, nav links, smooth scroll, dark mode, disclaimer, safe external links, alt text, image fallback, photo credit, no em dashes. Lists open `TODO: verify` items. | `bash tests/check.sh` | 24/24 pass |
| Playwright browser test: desktop + mobile, light + dark. Clicks every nav link and checks the section lands under the navbar, active link, no broken images, no sideways scroll, form errors, no JS errors. | `npm i playwright && node tests/browser-test.mjs index.html` | 48/48 pass |

Screenshots: `tests/screenshots/`. Our test machine could not reach openfoodfacts.org, so these screenshots show the fallback illustration. That also proves the fallback works. Check the real photos on the live URL.

## Open `TODO: verify` items (must fix before hand-in)
- [ ] Replace the 3 review quotes, names and star ratings with our real taste test (`index.html`, `#review`)
- [ ] Replace `studio@example.com` with our real email (`index.html` and `script.js`)

## Manual checklist (on the live URL)
- [ ] Real product photos load and are credited
- [ ] Each navbar link slides smoothly to its section
- [ ] Hamburger menu works on a phone
- [ ] Dark mode looks right (switch your phone to dark)
- [ ] Every Buy button opens the store in a new tab
- [ ] Contact form opens the mail app
