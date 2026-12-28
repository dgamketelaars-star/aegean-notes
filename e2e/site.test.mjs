// End-to-end checks for the live behaviour of this demo site.
// Run: npm run build && npm run test:e2e   (or: npm run test:e2e -- <deployed url>)
import { startSite, launch, runner } from "./harness.mjs";
const { base: BASE, stop } = await startSite("/aegean-notes/");
const b = await launch();
const { check: ok, done } = runner();
const errors = [];
const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));

// Crawl every internal link reachable from home + listing pages
const seen = new Set(); const queue = [BASE]; const notFound = []; const titles = new Map();
while (queue.length && seen.size < 60) {
  const url = queue.shift(); if (seen.has(url)) continue; seen.add(url);
  await page.goto(url, { waitUntil: "networkidle" });
  const h1 = await page.locator("h1").first().innerText().catch(() => "");
  titles.set(url, await page.title());
  if (/sailed/.test(h1)) notFound.push(url);
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.href));
  for (const h of hrefs) { const u = h.split("#")[0]; if (u.startsWith(BASE) && !seen.has(u)) queue.push(u); }
}
ok(`Crawled ${seen.size} pages, none lead to 404`, notFound.length === 0, notFound.join(", "));
const dupTitles = [...titles.values()].filter((t, i, a) => a.indexOf(t) !== i && !t.startsWith("Aegean Notes ·"));
ok("Every page has its own document title", dupTitles.length === 0, [...new Set(dupTitles)].join(" | "));
ok("No console errors while crawling", errors.length === 0, errors.slice(0, 3).join(" | "));

// Unknown route → 404 page
await page.goto(BASE + "does-not-exist", { waitUntil: "networkidle" });
ok("Unknown URL shows 404 page", /sailed/.test(await page.locator("h1").innerText()));

// Search
await page.goto(BASE + "search", { waitUntil: "networkidle" });
await page.fill("#q", "ferry");
const n = await page.locator("main article").count();
ok("Search 'ferry' finds stories", n > 0, `${n} results`);
await page.fill("#q", "zzzzqq");
ok("Search empty state shown", await page.getByText("Nothing found").isVisible());

// Filter chips
await page.goto(BASE + "posts?topic=culture", { waitUntil: "networkidle" });
ok("Topic filter shows 3 culture stories", (await page.locator("main article").count()) === 3);

// Article: TOC link scrolls & updates hash, heading not hidden under header
await page.goto(BASE + "posts/acropolis-at-dawn", { waitUntil: "networkidle" });
await page.locator('nav[aria-labelledby="toc-title"] a').nth(1).click();
await page.waitForTimeout(900);
const top = await page.evaluate(() => document.querySelector(location.hash)?.getBoundingClientRect().top ?? -1);
ok("TOC jumps to heading below sticky header", top >= 72 && top < 200, `heading top ${Math.round(top)}px`);

// Theme toggle
await page.goto(BASE, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Switch to dark mode/ }).click();
ok("Dark mode toggles", await page.evaluate(() => document.documentElement.classList.contains("dark")));
await page.reload({ waitUntil: "networkidle" });
ok("Dark mode persists after reload", await page.evaluate(() => document.documentElement.classList.contains("dark")));
await page.getByRole("button", { name: /Switch to light mode/ }).click();

// Contact form
await page.goto(BASE + "contact", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Send message" }).click();
ok("Contact: empty submit shows 3 errors, focuses name", (await page.locator(".field-error").count()) === 3 && (await page.evaluate(() => document.activeElement?.id)) === "name");
await page.fill("#name", "Sam Jansen"); await page.fill("#email", "sam@example.com"); await page.fill("#message", "Hello Elena, lovely blog!");
await page.getByRole("button", { name: "Send message" }).click();
ok("Contact: valid submit confirms", await page.getByText("Thanks, Sam!").isVisible());

// Newsletter
await page.goto(BASE, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Subscribe" }).click();
ok("Newsletter: invalid email shows error", await page.getByText("Please enter a complete email").isVisible());

// Keyboard: first Tab → skip link visible
await page.goto(BASE, { waitUntil: "networkidle" });
await page.keyboard.press("Tab");
const sk = await page.evaluate(() => ({ t: document.activeElement?.textContent, top: document.activeElement?.getBoundingClientRect().top }));
ok("Skip link visible on first Tab", sk.t === "Skip to content" && sk.top >= 0);

// Mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const overflow = [];
for (const path of ["", "posts", "posts/why-santorini-stole-my-heart", "topics/practical", "search", "about", "contact"]) {
  await m.goto(BASE + path, { waitUntil: "networkidle" });
  const ov = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (ov > 0) overflow.push(`/${path} ${ov}px`);
}
ok("No horizontal overflow on 7 mobile pages", overflow.length === 0, overflow.join(", "));
await m.goto(BASE, { waitUntil: "networkidle" });
await m.getByRole("button", { name: "Open menu" }).tap();
await m.getByRole("link", { name: "Culture" }).first().tap();
await m.waitForURL(/topics\/culture/);
ok("Mobile menu navigates and closes", !(await m.locator("#mobile-nav").isVisible()));
const small = await m.evaluate(() => [...document.querySelectorAll("a,button,input,textarea")].filter((el) => {
  const r = el.getBoundingClientRect(); if (!r.width || el.closest("[hidden]") || el.classList.contains("-translate-y-24")) return false;
  if (el.closest(".article-body,p")) return false;
  return r.height < 40;
}).map((el) => `${el.tagName}:"${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().height)}px`));
ok("Touch targets ≥ 40px tall (mobile category page)", small.length === 0, small.slice(0, 8).join(", "));

await b.close(); stop(); done();
