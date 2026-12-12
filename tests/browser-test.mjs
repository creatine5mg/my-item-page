// Browser test: clicks every nav link and checks the section lands under the navbar.
// Usage: node tests/browser-test.mjs <path-to-index.html>
import puppeteer from "puppeteer";
import path from "node:path";

const file = "file://" + path.resolve(process.argv[2] || "index.html");
const shots = path.join(path.dirname(path.resolve(process.argv[2] || "index.html")), "tests/screenshots");
const ids = ["product", "details", "pros", "cons", "review", "buy", "contact"];
const browser = await puppeteer.launch({ headless: "shell", args: ["--no-sandbox"] });
let fail = 0;
const errors = [];

for (const [name, w, h] of [["desktop", 1280, 800], ["mobile", 375, 740]]) {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewport({ width: w, height: h });
  await page.goto(file, { waitUntil: "load" });
  await page.screenshot({ path: `${shots}/${name}-top.png` });
  await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true });
  for (const id of ids) {
    if (name === "mobile") { await page.click(".nav__toggle"); }
    await page.click(`.nav__links a[href="#${id}"]`);
    await new Promise((r) => setTimeout(r, 1200)); // wait for smooth scroll
    const r = await page.evaluate((id) => {
      const nav = document.querySelector(".nav").getBoundingClientRect().bottom;
      const top = document.getElementById(id).getBoundingClientRect().top;
      const scrollable = document.documentElement.scrollHeight - innerHeight - scrollY > 2;
      return { nav, top, scrollable, hash: location.hash };
    }, id);
    // Section top should sit right under the navbar (or page is at the bottom)
    const good = r.hash === "#" + id && (Math.abs(r.top - r.nav) < 4 || (!r.scrollable && r.top >= r.nav - 4));
    console.log(`${good ? "PASS" : "FAIL"}  [${name}] #${id} top=${r.top.toFixed(0)} navBottom=${r.nav.toFixed(0)}`);
    if (!good) fail = 1;
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  console.log(`${overflow ? "FAIL" : "PASS"}  [${name}] no horizontal overflow`);
  if (overflow) fail = 1;
}
console.log(errors.length ? `FAIL  JS errors: ${errors.join("; ")}` : "PASS  no JS errors");
if (errors.length) fail = 1;
await browser.close();
process.exit(fail);
