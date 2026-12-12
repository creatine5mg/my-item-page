// Playwright browser test against the static export.
// Usage: npm run build && node tests/browser-test.mjs   (serves ./out on a local port)
// Set CHROME_PATH to use a specific Chrome; otherwise Playwright's own Chromium is used.
import { chromium } from "playwright-core";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff" };
const server = http.createServer((req, res) => {
  let p = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const url = `http://localhost:${server.address().port}/`;
const shots = path.resolve("tests/screenshots");

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const ids = ["product", "details", "pros", "cons", "review", "buy", "contact"];
let fail = 0;
const log = (ok, msg) => { console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`); if (!ok) fail = 1; };

for (const [name, width, height, reducedMotion] of [
  ["desktop", 1440, 900, "no-preference"],
  ["mobile", 390, 844, "no-preference"],
  ["desktop-reduced", 1280, 800, "reduce"],
]) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  // Smooth scrolling is checked statically (tests/check.sh). Software WebGL in CI is too slow
  // to animate it reliably, so landing positions are checked with instant jumps.
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await page.screenshot({ path: `${shots}/${name}-hero.png`, timeout: 90000 });

  const canvas = await page.$("[data-testid=hero-visual] canvas");
  const heroImg = await page.$("[data-testid=hero-visual] img");
  log(!!canvas || !!heroImg, `[${name}] hero shows the 3D bottle${canvas ? "" : " (fallback image)"}`);

  for (const id of ids) {
    if (width < 768) { await page.click(".nav__toggle"); await page.waitForTimeout(300); }
    await page.click(`.nav__links a[href="#${id}"]:visible`);
    // wait until scrolling settles (smooth scroll can be slow with software WebGL)
    let last = -1;
    for (let k = 0; k < 40; k++) {
      await page.waitForTimeout(250);
      const y = await page.evaluate(() => scrollY);
      if (y === last) break;
      last = y;
    }
    const r = await page.evaluate((id) => {
      const nav = document.querySelector(".nav > div").getBoundingClientRect().bottom;
      const top = document.getElementById(id).getBoundingClientRect().top;
      const atBottom = document.documentElement.scrollHeight - innerHeight - scrollY <= 2 || scrollY === 0;
      return { nav, top, atBottom, hash: location.hash };
    }, id);
    const ok = r.hash === "#" + id && (Math.abs(r.top - r.nav) < 6 || (r.atBottom && r.top >= r.nav - 6));
    log(ok, `[${name}] #${id} lands under navbar (top=${r.top.toFixed(0)}, nav=${r.nav.toFixed(0)})`);
    if (["details", "review", "buy"].includes(id)) await page.screenshot({ path: `${shots}/${name}-${id}.png`, timeout: 90000 });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  log(!overflow, `[${name}] no horizontal overflow`);
  await page.click("#contact-form button[type=submit]");
  log(await page.isVisible("#e-name"), `[${name}] empty form shows inline error`);
  log(errors.length === 0, `[${name}] no JS errors ${errors.slice(0, 3).join(" | ")}`);
  await ctx.close();
}
await browser.close();
server.close();
process.exit(fail);
