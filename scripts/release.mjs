/* Что уже опубликовано. От ответа зависит, какую установку показывает сайт. */
import { mkdirSync, writeFileSync } from "node:fs";

async function ask(url, version) {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} ответил ${res.status}`);
  return version(await res.json()) ?? null;
}
const npm = (name) => ask(`https://registry.npmjs.org/${name.replace("/", "%2f")}`, (r) => r["dist-tags"]?.latest);
const pub = (name) => ask(`https://pub.dev/api/packages/${name}`, (r) => r.latest?.version);
/* Swift и Kotlin ставятся прямо из GitHub по метке версии. Новую метку впишите сюда. */
const tags = { swift: "0.1.0", kotlin: "0.1.0" };

const pair = async (ask, ui, corporate) => {
  const [a, b] = await Promise.all([ask(ui), ask(corporate)]);
  return { ui: a, "corporate-ui": b };
};
const [react, vue, flutter] = await Promise.all([
  pair(npm, "@innomart/ui", "@innomart/corporate-ui"),
  pair(npm, "@innomart/ui-vue", "@innomart/corporate-ui-vue"),
  pair(pub, "innomart_ui", "innomart_corporate_ui"),
]);
const out = { react, vue, flutter, ...Object.fromEntries(Object.entries(tags).map(([k, v]) => [k, { ui: v, "corporate-ui": v }])) };
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/release.json", JSON.stringify(out));
console.log("Опубликовано:", out);
