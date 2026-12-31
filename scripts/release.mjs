/* Вышли ли пакеты в npm. От ответа зависит, какую команду установки показывает сайт. */
import { mkdirSync, writeFileSync } from "node:fs";

const packages = { ui: "@innomart/ui", "corporate-ui": "@innomart/corporate-ui" };
const out = {};
for (const [lib, name] of Object.entries(packages)) {
  const res = await fetch(`https://registry.npmjs.org/${name.replace("/", "%2f")}`);
  if (res.ok) out[lib] = (await res.json())["dist-tags"]?.latest ?? null;
  else if (res.status === 404) out[lib] = null;
  else throw new Error(`npm ответил ${res.status} про ${name}`);
}
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/release.json", JSON.stringify(out));
console.log("npm:", out);
