# 4. Test

## Automated
| Test | Command | Result (2026-12-12) |
|---|---|---|
| Static checks: 7 sections in order, nav links, smooth scroll, disclaimer, safe external links, image alt text | `bash tests/check.sh` | 21/21 pass |
| Browser test: clicks every nav link at 1280 px and 375 px, checks each section lands right under the navbar, no sideways scroll, no JS errors | `node tests/browser-test.mjs index.html` (needs `npm i puppeteer`) | 17/17 pass |

Screenshots: `tests/screenshots/` (desktop and mobile, top and full page).

## Manual checklist (do this on the live URL too)
- [ ] Each navbar link slides smoothly to its section
- [ ] Hamburger menu opens and closes on a phone
- [ ] Every Buy button opens the store in a new tab
- [ ] Contact form opens the mail app with the subject filled in
- [ ] Disclaimer visible in hero and footer
