/* Открывает каждую страницу и каждый пример собранного сайта: ошибки в консоли, пустые примеры, вылезшая вбок вёрстка.
   Нужен Playwright: node scripts/browser-check.mjs http://localhost:4173 */
import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";

const { chromium } = createRequire(import.meta.url)("playwright");
const origin = process.argv[2] ?? "http://localhost:4173";
const urls = [...readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/[^/]+([^<]+)/g)].map((m) => ({ url: m[1], page: true }));
for (const lib of ["ui", "corporate-ui"])
  for (const f of readdirSync(`examples/${lib}`).filter((f) => f.endsWith(".tsx")))
    for (const l of ["ru", "en"]) urls.push({ url: `/ui-docs/preview/${lib}/index.html?e=${f.replace(".tsx", "")}&l=${l}` });

const browser = await chromium.launch();
const problems = [];
const work = async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  for (let job; (job = urls.shift()); ) {
    const page = await context.newPage();
    page.on("console", (m) => m.type() === "error" && problems.push(`${job.url}: ${m.text().slice(0, 300)}`));
    page.on("pageerror", (e) => problems.push(`${job.url}: ${e.message.slice(0, 300)}`));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${job.url}: ${r.status()} ${r.url()}`));
    await page.goto(origin + job.url, { waitUntil: "load" });
    await page.waitForTimeout(job.page ? 150 : 250);
    const seen = await page.evaluate(() => ({ wide: document.documentElement.scrollWidth - innerWidth, height: document.getElementById("app").getBoundingClientRect().height, text: document.body.innerText }));
    if (seen.wide > 1) problems.push(`${job.url}: шире экрана на ${seen.wide}px`);
    if (seen.height < 40 && !/cookie/.test(job.url)) problems.push(`${job.url}: пусто`);
    if (/\/en\/|l=en/.test(job.url) && !job.url.includes("language") && /[а-яё]{4,}/i.test(seen.text.replace(/Русский/g, ""))) problems.push(`${job.url}: русский текст: ${seen.text.match(/.*[а-яё]{4,}.*/i)[0].slice(0, 120)}`);
    await page.close();
  }
};
await Promise.all(Array.from({ length: 6 }, work));
await browser.close();
console.log(problems.length ? [...new Set(problems)].join("\n") : "Все страницы и примеры в порядке");
process.exit(problems.length ? 1 : 0);
