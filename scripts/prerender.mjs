/* Готовый HTML для каждой страницы: сайт читается и без JavaScript, и поисковиками. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { fill, pageData } from "./page-data.mjs";

const origin = process.env.SITE_ORIGIN ?? "https://inno-site-project.github.io";
const server = await import(pathToFileURL(resolve(".ssr/server.js")));
const { routes, path, url, base, titleOf, descriptionOf, langs, render } = server;
const template = readFileSync("dist/index.html", "utf8");
const save = (file, text) => {
  const to = join("dist", file);
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, text);
};

for (const route of [...routes, { kind: "missing", lang: "ru" }]) {
  const data = pageData(route, server);
  const file = path(route);
  const alternates = route.kind === "missing" ? [] : langs.map((lang) => [lang, url({ ...route, lang })]);
  save(file.endsWith(".html") ? file : `${file}index.html`, fill(template, { html: render(route, data), data, route, title: titleOf(route), description: descriptionOf(route), alternates, origin }));
}

save(
  "index.html",
  `<!doctype html><html lang="ru"><head><meta charset="utf-8" /><title>InnoMart UI</title><meta name="viewport" content="width=device-width" />
<script>location.replace("${base}" + (/^(ru|uz|kk|ky|tg|be|uk)/i.test(navigator.language) ? "ru/" : "en/"))</script>
<noscript><meta http-equiv="refresh" content="0; url=${base}ru/" /></noscript></head>
<body><a href="${base}ru/">Русский</a> <a href="${base}en/">English</a></body></html>\n`,
);
save("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `<url><loc>${origin}${url(r)}</loc></url>`).join("\n")}\n</urlset>\n`);
save(".nojekyll", "");
console.log(`Страниц: ${routes.length}`);
