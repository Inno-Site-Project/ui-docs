/* Полнота документации: у каждого компонента есть страница, у свойства пояснение, у примера файл. */
import { existsSync, readdirSync, readFileSync } from "node:fs";

const api = JSON.parse(readFileSync("src/generated/api.json", "utf8"));
const { props, propText } = await import("../src/content/props.ts");
const { nativeApi } = await import("../src/content/native.ts");
const { propAbout } = await import("../src/content/native-props.ts");
const libs = { ui: await import("../src/content/ui.ts"), "corporate-ui": await import("../src/content/corporate-ui.ts") };
/* Описаны на странице «Подключение» или в тексте страниц. */
const elsewhere = new Set(["LinkProvider", "Link", "UiLocaleProvider", "NativeSelect"]);
const extensions = [".tsx", ".vue", ".kt", ".swift", ".dart"];
const platforms = { vue: ".vue", kotlin: ".kt", swift: ".swift", flutter: ".dart" };
/* Есть только в вебе: на телефоне нет ни cookie, ни перетаскивания файлов. */
const webOnly = new Set(["file-drop-basic", "cookie-basic", "share-basic"]);
const errors = [];
const used = new Set();

for (const [lib, { pages, groups }] of Object.entries(libs)) {
  const { components } = api[lib];
  const shown = new Set(pages.flatMap((p) => p.api));
  for (const name of Object.keys(components)) if (!shown.has(name) && !elsewhere.has(name)) errors.push(`${lib}: у ${name} нет страницы`);
  for (const p of pages) {
    if (!groups.some((g) => g.id === p.group)) errors.push(`${lib}/${p.slug}: нет группы ${p.group}`);
    for (const name of p.api) {
      if (!components[name]) errors.push(`${lib}/${p.slug}: в библиотеке нет ${name}`);
      for (const prop of components[name]?.props ?? []) {
        if (!propText(name, prop.name)) errors.push(`${lib}: нет пояснения к ${name}.${prop.name}`);
        used.add(props[`${name}.${prop.name}`] ? `${name}.${prop.name}` : prop.name);
      }
    }
  }
  const examples = new Set(["first-screen", "first-page", ...pages.flatMap((p) => p.examples.map((e) => e.id))]);
  for (const id of examples) if (!id.startsWith("first-") && !existsSync(`examples/${lib}/${id}.tsx`)) errors.push(`${lib}: нет примера ${id}.tsx`);
  for (const [platform, ext] of Object.entries(platforms)) {
    const all = JSON.parse(readFileSync(`api/${lib}/${platform}.json`, "utf8"));
    for (const p of pages) {
      const own = nativeApi(lib, platform, p.api, all);
      for (const e of p.examples) if (!existsSync(`examples/${lib}/${e.id}${ext}`) && (platform === "vue" || !webOnly.has(e.id))) errors.push(`${lib}: нет примера ${e.id}${ext}`);
      for (const [name, { props }] of Object.entries(own)) for (const x of props) if (!propAbout(platform, name, x.name)) errors.push(`${lib}, ${platform}: нет пояснения к ${name}.${x.name}`);
    }
  }
  for (const f of readdirSync(`examples/${lib}`)) {
    const ext = extensions.find((e) => f.endsWith(e));
    if (!ext || !examples.has(f.slice(0, -ext.length))) errors.push(`${lib}: пример ${f} нигде не показан`);
  }
}
for (const key of Object.keys(props)) if (!used.has(key)) console.warn(`лишнее пояснение: ${key}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Документация полная");
