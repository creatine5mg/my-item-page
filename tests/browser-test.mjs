// Playwright browser test: clicks every nav link and checks the section lands right under the navbar.
// Runs desktop + mobile, light + dark. Saves screenshots to tests/screenshots/.
// Usage: node tests/browser-test.mjs [path/to/index.html]
// Needs: npm i playwright (or playwright-core + CHROME_PATH=/path/to/chrome)
import { chromium } from "playwright-core";
import path from "node:path";

const index = path.resolve(process.argv[2] || "index.html");
const shots = path.join(path.dirname(index), "tests/screenshots");
const ids = ["product", "details", "pros", "cons", "review", "buy", "contact"];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
let fail = 0;
const log = (good, msg) => { console.log(`${good ? "PASS" : "FAIL"}  ${msg}`); if (!good) fail = 1; };

const runs = [
  ["desktop-light", 1280, 800, "light"],
  ["desktop-dark", 1280, 800, "dark"],
  ["mobile-light", 375, 740, "light"],
  ["mobile-dark", 375, 740, "dark"],
];
for (const [name, width, height, colorScheme] of runs) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("file://" + index, { waitUntil: "load" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${shots}/${name}-top.png` });

  // Images show either the real photo or the fallback, never a broken icon
  const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).length);
  log(broken === 0, `[${name}] no broken images`);

  for (const id of ids) {
    if (width < 768) await page.click(".nav__toggle");
    await page.click(`.nav__links a[href="#${id}"]`);
    await page.waitForTimeout(1200); // smooth scroll
    const r = await page.evaluate((id) => {
      const nav = document.querySelector(".nav").getBoundingClientRect().bottom;
      const top = document.getElementById(id).getBoundingClientRect().top;
      const atBottom = document.documentElement.scrollHeight - innerHeight - scrollY <= 2;
      return { nav, top, atBottom, hash: location.hash };
    }, id);
    const good = r.hash === "#" + id && (Math.abs(r.top - r.nav) < 4 || (r.atBottom && r.top >= r.nav - 4));
    log(good, `[${name}] #${id} lands under navbar (top=${r.top.toFixed(0)}, nav=${r.nav.toFixed(0)})`);
  }
  const active = await page.$eval(".nav__links a.active", (a) => a.getAttribute("href")).catch(() => null);
  log(active === "#contact", `[${name}] active nav link follows scroll (${active})`);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  log(!overflow, `[${name}] no horizontal overflow`);

  // Contact form shows inline errors when empty
  await page.click("#contact-form button");
  const errShown = await page.isVisible("#e-name");
  log(errShown, `[${name}] empty form shows inline error`);

  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true });
  log(errors.length === 0, `[${name}] no JS errors ${errors.join("; ")}`);
  await ctx.close();
}
await browser.close();
process.exit(fail);
