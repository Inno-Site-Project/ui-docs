/* Данные одной страницы: раскрашенный код примеров, свойства, цвета. Считаются при сборке. */
import { existsSync, readFileSync } from "node:fs";
import { createHighlighter } from "shiki";

const json = (f) => JSON.parse(readFileSync(f, "utf8"));
const highlighter = await createHighlighter({ themes: ["github-dark-default"], langs: ["tsx", "ts", "css", "html", "bash", "vue", "kotlin", "swift", "dart"] });

const paint = (code, lang) => ({ text: code, html: highlighter.codeToHtml(code, { lang, theme: "github-dark-default" }) });

const str = String.raw`"((?:[^"\\]|\\.)*)"`;
/** Код примера на языке читателя: t("Да", "Yes") становится строкой, служебный импорт исчезает. */
export function localize(source, lang) {
  const n = lang === "en" ? 1 : 0;
  const say = (...pair) => pair[n];
  return source
    .replace(/^import \{[^}]*\} from "#docs";\n/m, "")
    .replace(new RegExp(String.raw`(=?)\{t\(${str}, ${str}\)\}`, "g"), (_, eq, ru, en) => {
      const text = say(ru, en);
      if (text.includes("\\")) return `${eq}{"${text}"}`;
      return eq ? `="${text}"` : text;
    })
    .replace(new RegExp(String.raw`\bt\(${str}, ${str}\)`, "g"), (_, ru, en) => `"${say(ru, en)}"`)
    .replace(/=\{asset\("([^"]+)"\)\}/g, '="/$1"')
    .replace(/\basset\("([^"]+)"\)/g, '"/$1"')
    .replace(/\[\[([^|\]]*)\|([^\]]*)\]\]/g, (_, ru, en) => say(ru, en))
    .trim();
}

export function pageData(route, { platforms, snippets, pageOf, lib }) {
  const release = json("src/generated/release.json");
  const data = { code: {}, snippets: {}, api: {}, release };
  if (route.kind === "home" || route.kind === "missing") return data;
  const api = json("src/generated/api.json")[route.lib];
  data.version = release[route.lib] ?? api.version;
  const example = (id) => {
    data.code[id] = {};
    for (const p of platforms) {
      const file = `examples/${route.lib}/${id}.${p.file}`;
      if (existsSync(file)) data.code[id][p.id] = paint(localize(readFileSync(file, "utf8"), route.lang), p.code);
    }
  };
  if (route.kind === "component") {
    const page = pageOf(route.lib, route.slug);
    page.examples.forEach((e) => example(e.id));
    data.api.react = Object.fromEntries(page.api.map((n) => [n, api.components[n]]));
    for (const p of platforms) {
      const file = `api/${route.lib}/${p.id}.json`;
      if (p.id === "react" || !existsSync(file)) continue;
      const all = json(file);
      data.api[p.id] = Object.fromEntries(page.api.filter((n) => all[n]).map((n) => [n, all[n]]));
    }
  } else {
    if (!route.slug) example(route.lib === "ui" ? "first-screen" : "first-page");
    if (route.slug === "tokens") data.tokens = json("src/generated/tokens.json")[route.lib];
    for (const [id, s] of Object.entries(snippets(route.lib))) data.snippets[id] = paint(typeof s.code === "string" ? s.code : s.code[route.lang === "en" ? 1 : 0], s.lang);
  }
  return data;
}

export function fill(template, { html, data, route, title, description, alternates, origin }) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    ...alternates.map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${origin}${href}" />`),
  ].join("\n    ");
  const state = JSON.stringify({ route, data }).replace(/</g, "\\u003c");
  return template
    .replace('<html lang="ru"', () => `<html lang="${route.lang}"`)
    .replace("<!--head-->", () => head)
    .replace("<!--app-->", () => html)
    .replace("<!--data-->", () => `<script id="page" type="application/json">${state}</script>`);
}
