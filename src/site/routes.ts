import * as corporate from "../content/corporate-ui";
import type { ComponentPage, LibId, Text } from "../content/types";
import * as ui from "../content/ui";

export type Lang = "ru" | "en";
export const langs: Lang[] = ["ru", "en"];
export const libs = {
  ui: { name: "InnoMart UI", package: "@innomart/ui", repo: "https://github.com/Inno-Site-Project/ui", ...ui },
  "corporate-ui": { name: "Corporate UI", package: "@innomart/corporate-ui", repo: "https://github.com/Inno-Site-Project/corporate-ui", ...corporate },
};
export const libIds: LibId[] = ["ui", "corporate-ui"];

export type Route =
  | { kind: "home"; lang: Lang }
  | { kind: "guide"; lang: Lang; lib: LibId; slug: "" | "tokens" | "setup" }
  | { kind: "component"; lang: Lang; lib: LibId; slug: string }
  | { kind: "missing"; lang: Lang };

export const guides: { slug: "" | "tokens" | "setup"; title: Text }[] = [
  { slug: "", title: ["Установка", "Installation"] },
  { slug: "tokens", title: ["Цвета и шрифты", "Colours and fonts"] },
  { slug: "setup", title: ["Язык, тема, переходы", "Language, theme, navigation"] },
];

export const base = import.meta.env.BASE_URL;
export const pick = (lang: Lang, text: Text) => text[lang === "en" ? 1 : 0];

export function path(r: Route): string {
  if (r.kind === "home") return `${r.lang}/`;
  if (r.kind === "missing") return "404.html";
  return `${r.lang}/${r.lib}/${r.slug ? `${r.slug}/` : ""}`;
}
export const url = (r: Route) => base + path(r);

export const pageOf = (lib: LibId, slug: string): ComponentPage => libs[lib].pages.find((p) => p.slug === slug)!;

export const routes: Route[] = langs.flatMap((lang) => [
  { kind: "home", lang } as Route,
  ...libIds.flatMap((lib): Route[] => [
    ...guides.map((g): Route => ({ kind: "guide", lang, lib, slug: g.slug })),
    ...libs[lib].pages.map((p): Route => ({ kind: "component", lang, lib, slug: p.slug })),
  ]),
]);

export function titleOf(r: Route): string {
  if (r.kind === "home") return pick(r.lang, ["Документация InnoMart UI", "InnoMart UI documentation"]);
  if (r.kind === "missing") return "404";
  const name = r.kind === "guide" ? pick(r.lang, guides.find((g) => g.slug === r.slug)!.title) : pick(r.lang, pageOf(r.lib, r.slug).title);
  return `${name} | ${libs[r.lib].name}`;
}
export function descriptionOf(r: Route): string {
  if (r.kind === "component") return pick(r.lang, pageOf(r.lib, r.slug).lead);
  return pick(r.lang, ["Компоненты InnoMart UI и InnoMart Corporate UI с живыми примерами, кодом и свойствами.", "InnoMart UI and InnoMart Corporate UI components with live examples, code and props."]);
}
