import type { LibId } from "./types";
import type { Platform } from "./platforms";

type Prop = { name: string; type: string; required?: boolean; def?: string; bare?: boolean; slot?: boolean; values?: string[] };
type Entry = { kind: string; props: Prop[]; base?: string; values?: string[] };
export type NativeApi = Record<string, Entry>;

/* На мобильных платформах части одного компонента собраны вместе. Слева имя в React, справа имена без приставки. */
const merged: Record<string, string[]> = {
  Button: ["Button", "IconButton"],
  DropdownMenu: ["DropdownMenu", "MenuItem"],
  DropdownMenuItem: ["MenuItem"],
  SmartLink: [],
  CheckboxField: ["Checkbox"],
  Slider: ["Slider", "RangeSlider"],
  Dialog: ["Dialog"],
  Sheet: ["Sheet"],
  ConfirmDialog: ["ConfirmDialog", "Confirm"],
  Table: ["Table", "Column"],
  Tabs: ["Tabs", "Tab"],
  SideTabsList: ["SideTabs"],
  ToastProvider: ["ToastProvider", "ToastHost", "Toast"],
  Text: ["Paragraph"],
  FormCard: ["FormCard"],
  Radio: ["Option"],
  News: ["News", "NewsEntry"],
  Street: ["Pattern"],
  Art: ["Art"],
};

const prefix: Record<LibId, string> = { ui: "Inno", "corporate-ui": "Corp" };
const lower = (s: string) => s[0].toLowerCase() + s.slice(1);

/** Свойства компонентов страницы под именами выбранной платформы. */
export function nativeApi(lib: LibId, platform: Platform, names: string[], all: NativeApi): Record<string, Entry> {
  const out: Record<string, Entry> = {};
  const p = prefix[lib];
  const put = (name: string) => {
    const entry = all[name];
    if (!entry || out[name]) return;
    out[name] = {
      ...entry,
      props: entry.props
        .filter((x) => x.name !== "modifier" && x.name !== "key")
        .map((x) => {
          const values = x.type.match(/\w+/g)?.map((t) => all[t]).find((e) => e?.kind === "enum")?.values;
          return values?.length ? { ...x, values } : x;
        }),
    };
  };
  for (const n of names) {
    if (platform === "vue") {
      put(n);
      continue;
    }
    for (const c of merged[n] ?? [n]) for (const name of [`${p}${c}`, `.${lower(p)}${c}`, `show${p}${c}`]) put(name);
  }
  if (names.includes("ToastProvider") && platform !== "vue") {
    const corp = lib === "corporate-ui";
    const text = { kotlin: "String", swift: "String", flutter: "String" }[platform as "kotlin" | "swift" | "flutter"];
    const tone = platform === "flutter" ? `${p}ToastTone` : "InnoToastTone";
    const none = platform === "swift" ? "nil" : "null";
    const values = all[tone]?.values ?? ["success", "error", "info", "warning"].map((v) => (platform === "kotlin" ? v[0].toUpperCase() + v.slice(1) : v));
    const show = platform === "flutter" ? (corp ? "context.corpToast" : "context.toast") : "toast.show";
    const act = platform === "swift" ? { name: "action", type: "(() -> Void)?" } : { name: "onAction", type: platform === "kotlin" ? "(() -> Unit)?" : "VoidCallback?" };
    out[show] = {
      kind: "function",
      props: [
        { name: "title", type: text, required: true },
        { name: "description", type: `${text}?`, def: none },
        { name: "tone", type: tone, def: { kotlin: "InnoToastTone.Success", swift: ".success", flutter: `${tone}.success` }[platform as "kotlin"], values },
        // У корпоративного уведомления во Flutter кнопки нет.
        ...(platform === "flutter" && corp ? [] : [{ name: "actionLabel", type: `${text}?`, def: none }, { ...act, def: none }]),
      ],
    };
  }
  // Типы, из которых собирают списки: пункт меню, вкладка, вариант выбора.
  if (platform !== "vue")
    for (const e of Object.values(out)) for (const x of e.props) for (const t of x.type.match(/\b(?:Inno|Corp)\w+/g) ?? []) if (all[t]?.kind === "data" && !/Theme|FontSize|Colors/.test(t)) put(t);
  return out;
}
