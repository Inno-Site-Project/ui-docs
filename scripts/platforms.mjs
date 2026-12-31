/*
 * Свойства компонентов Vue, Kotlin, Swift и Flutter из исходников библиотек.
 *   node scripts/platforms.mjs <папка, где лежат ui-vue, ui-compose, ui-swift, ui-flutter>
 * Пишет api/<библиотека>/<платформа>.json. Запускают после выпуска новой версии.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const from = process.argv[2];
if (!from) throw new Error("Укажите папку с репозиториями библиотек");
const files = (d, ext) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name), ext) : e.name.endsWith(ext) ? [join(d, e.name)] : [])).sort();
const tidy = (s) => s.replace(/\s+/g, " ").trim();

/** Делит список параметров по запятым верхнего уровня. */
function split(text, by = ",") {
  const out = [];
  let depth = 0, cur = "", quote = "";
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) { cur += c; if (c === quote && text[i - 1] !== "\\") quote = ""; continue; }
    if (c === '"' || c === "'") quote = c;
    const arrow = c === ">" && (text[i - 1] === "-" || text[i - 1] === "=");
    if ("([{<".includes(c)) depth++;
    if (")]}>".includes(c) && !arrow) depth--;
    if (c === by && depth === 0) { out.push(cur); cur = ""; } else cur += c;
  }
  if (cur.trim()) out.push(cur);
  return out.map((s) => s.trim());
}
/** Содержимое скобок, которые открываются в позиции i. */
function inside(text, i) {
  let depth = 0;
  for (let j = i; j < text.length; j++) {
    if (text[j] === '"') { j = text.indexOf('"', j + 1); continue; }
    if ("([{".includes(text[j])) depth++;
    if (")]}".includes(text[j]) && --depth === 0) return text.slice(i + 1, j);
  }
  throw new Error("скобка не закрыта: " + text.slice(i, i + 60));
}
const noComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const param = (name, type, def) => ({ name, type: tidy(type), required: def === undefined, ...(def === undefined ? {} : { def: tidy(def) }) });
const eq = (s) => { const p = split(s, "="); return p.length > 1 && !/[=!<>]$/.test(p[0]) ? [p[0], p.slice(1).join("=")] : [s]; };

function kotlin(dir) {
  const out = {};
  for (const f of files(dir, ".kt")) {
    const text = noComments(readFileSync(f, "utf8"));
    for (const m of text.matchAll(/^public (?:data )?(fun|class|enum class)\s+(?:<[^>]+> )?((?:Inno|Corp)\w+)(?:<[^>]+>)?/gm)) {
      const [all, kind, name] = m;
      const at = m.index + all.length;
      if (kind === "enum class") {
        const body = inside(text, text.indexOf("{", at));
        out[name] = { kind: "enum", values: split(body.split(";")[0]).map((v) => v.replace(/\(.*/s, "").trim()).filter(Boolean) };
        continue;
      }
      if (text[at] !== "(") continue;
      const props = split(inside(text, at)).map((p) => {
        const [, n, rest] = /^(?:public )?(?:va[lr] )?(\w+)\s*:\s*([\s\S]+)$/.exec(p.replace(/^(?:@\w+ )*(?:crossinline |noinline )?/, "")) ?? [];
        if (!n || /^(internal|private)/.test(p)) return null;
        const [t, d] = eq(rest);
        return param(n, t, d);
      }).filter(Boolean);
      out[name] ??= { kind: kind === "fun" ? "view" : "data", props };
    }
  }
  return out;
}

function swift(dir) {
  const out = {};
  const params = (s) => split(s).map((p) => {
    const m = /^((?:@\w+(?:\([^)]*\))?\s+)*)(\w+)(?:\s+(\w+))?\s*:\s*([\s\S]+)$/.exec(p);
    const [t, d] = eq(m[4]);
    const x = param(m[2] === "_" ? m[3] : m[2], t.replace(/@escaping |@MainActor |@Sendable |@autoclosure /g, ""), d);
    return m[2] === "_" ? { ...x, bare: true } : x;
  });
  for (const f of files(dir, ".swift")) {
    const text = noComments(readFileSync(f, "utf8")).replace(/^\s*\/\/\/.*$/gm, "");
    for (const m of text.matchAll(/public (?:indirect )?(struct|enum|final class) ((?:Inno|Corp)\w+)[^{\n]*\{/g)) {
      const body = inside(text, m.index + m[0].length - 1);
      const name = m[2];
      if (m[1] === "enum") { out[name] = { kind: "enum", values: [...body.matchAll(/^\s*case ([^\n:({}]+)$|(?:^|\s)case ([\w, ]+)(?=\s|$)/gm)].flatMap((x) => (x[1] ?? x[2]).split(",").map((v) => v.trim().replace(/ .*/, ""))).filter(Boolean) }; continue; }
      const inits = [...body.matchAll(/public init(?:<[^>]+>)?\(/g)].map((i) => params(inside(body, i.index + i[0].length - 1)));
      if (!inits.length) continue;
      const main = inits.reduce((a, b) => (b.length > a.length ? b : a));
      out[name] = { kind: /: *View/.test(m[0]) ? "view" : "data", props: main };
    }
    for (const m of text.matchAll(/public func ((?:inno|corp)\w+)(?:<[^>]+>)?\(/g)) {
      const props = params(inside(text, m.index + m[0].length - 1));
      const name = "." + m[1];
      if (!out[name] || out[name].props.length < props.length) out[name] = { kind: "modifier", props };
    }
  }
  return out;
}

function dart(dir) {
  const out = {};
  for (const f of files(dir, ".dart")) {
    const text = noComments(readFileSync(f, "utf8")).replace(/^\s*\/\/\/.*$/gm, "");
    for (const m of text.matchAll(/^enum ((?:Inno|Corp)\w+)[^{]*\{/gm)) out[m[1]] = { kind: "enum", values: split(inside(text, m.index + m[0].length - 1).split(";")[0]).map((v) => v.replace(/\(.*/s, "").trim()).filter(Boolean) };
    for (const m of text.matchAll(/^typedef ((?:Inno|Corp)\w+)(?:<[^=]*>)? = \(/gm)) out[m[1]] = { kind: "data", record: true, props: split(inside(text, m.index + m[0].length - 1).replace(/^\{|\}$/g, "")).map((p) => { const i = p.lastIndexOf(" "); return param(p.slice(i + 1), p.slice(0, i)); }) };
    for (const m of text.matchAll(/^(?:abstract |sealed |final )*class ((?:Inno|Corp)\w+)([^{]*)\{/gm)) {
      const name = m[1];
      const body = inside(text, m.index + m[0].length - 1);
      const c = new RegExp(`^\\s*(?:const )?${name}\\(`, "m").exec(body);
      if (!c) continue;
      const types = Object.fromEntries([...body.matchAll(/^\s*(?:late )?final ([^=;]+?) (\w+)(?:, (\w+))*;/gm)].flatMap((x) => x[0].trim().replace(/^(?:late )?final /, "").replace(/;$/, "").match(/^(.*?) (\w+(?:, \w+)*)$/s).slice(2)[0].split(", ").map((n) => [n, x[1]])));
      const read = (list, named) => split(list).filter((p) => !/super\.key/.test(p)).map((p) => {
        const need = /^required /.test(p);
        const [left, d] = eq(p.replace(/^required /, ""));
        const own = /this\.(\w+)$/.exec(left.trim());
        const n = own ? own[1] : /(\w+)$/.exec(left.trim())[1];
        const type = own ? types[n] ?? "dynamic" : left.trim().replace(/ ?\w+$/, "") || "dynamic";
        return { ...param(n, type, d), required: named ? need : true, ...(named ? {} : { bare: true }) };
      });
      const list = inside(body, c.index + c[0].length - 1);
      const cut = list.search(/[{[]/);
      const props = cut < 0 ? read(list) : [...read(list.slice(0, cut)), ...read(inside(list, cut), true)];
      out[name] = { kind: /Widget/.test(m[2]) ? "view" : "data", props };
    }
    for (const m of text.matchAll(/^Future<[^(]*> (show(?:Inno|Corp)\w+)(?:<\w+>)?\(/gm)) {
      const list = inside(text, m.index + m[0].length - 1);
      const cut = list.indexOf("{");
      const one = (p) => { const [l, d] = eq(p.replace(/^required /, "")); const [, t, n] = /^(.*) (\w+)$/s.exec(l.trim()); return { ...param(n, t, d), required: /^required /.test(p) }; };
      out[m[1]] = { kind: "function", props: [...split(cut < 0 ? list : list.slice(0, cut)).map((p) => ({ ...one(p), required: true, bare: true })), ...(cut < 0 ? [] : split(inside(list, cut)).map(one))] };
    }
  }
  return out;
}

function vue(dir) {
  const out = {};
  for (const f of files(dir, ".tsx")) {
    const src = ts.createSourceFile(f, readFileSync(f, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const types = {};
    src.forEachChild((n) => { if (ts.isTypeAliasDeclaration(n) || ts.isInterfaceDeclaration(n)) types[n.name.text] = n; });
    const members = (t) => {
      if (!t) return [];
      if (ts.isTypeLiteralNode(t) || ts.isInterfaceDeclaration(t)) return [...t.members];
      if (ts.isIntersectionTypeNode(t)) return t.types.flatMap(members);
      if (ts.isTypeReferenceNode(t) && types[t.typeName.getText()]) { const d = types[t.typeName.getText()]; return members(ts.isTypeAliasDeclaration(d) ? d.type : d); }
      return [];
    };
    src.forEachChild((n) => {
      if (ts.isTypeAliasDeclaration(n) && ts.isTypeLiteralNode(n.type) && n.modifiers) out[n.name.text] = { kind: "type", props: n.type.members.map((p) => ({ name: p.name?.getText(), type: tidy(p.type?.getText() ?? ""), required: !p.questionToken })) };
      if (!ts.isVariableStatement(n) || !n.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) return;
      for (const d of n.declarationList.declarations) {
        const name = d.name.getText();
        if (!/^[A-Z]/.test(name) || !d.initializer) continue;
        let call = d.initializer;
        while (ts.isAsExpression(call) || ts.isParenthesizedExpression(call)) call = call.expression;
        if (!ts.isCallExpression(call)) continue;
        const what = call.expression.getText();
        if (what === "box" || what === "wrap") { out[name] = { kind: "view", props: [], base: what === "box" ? `<${call.arguments[1].getText().replace(/"/g, "")}>` : "Reka UI" }; continue; }
        if (what !== "defineComponent") continue;
        const fn = call.arguments[0];
        const p = fn.parameters?.[0];
        const body = call.getText();
        const defaults = Object.fromEntries([...body.matchAll(/props\.(\w+) \?\? ("[^"]*"|\d+|\[\]|true|false)/g)].map((m) => [m[1], m[2]]));
        const slots = /Parts<([^>]+)>/.exec(call.arguments[1]?.getText() ?? "")?.[1].match(/"(\w+)"/g)?.map((s) => s.slice(1, -1)) ?? [];
        const emits = [...(call.arguments[1]?.getText().matchAll(/^\s*"?([\w:]+)"?: \(/gm) ?? [])].map((m) => m[1]).filter((e) => !e.startsWith("update:"));
        const inline = [...(call.arguments[1]?.getText().matchAll(/(?:emits: \{|, )\s*"?([a-z][\w:]*)"?: \(/g) ?? [])].map((m) => m[1]).filter((e) => !e.startsWith("update:"));
        const props = members(p?.type).filter((x) => x.name && !["class", "modelModifiers"].includes(x.name.getText()) && !/Class$/.test(x.name.getText())).map((x) => {
          const key = x.name.getText().replace(/"/g, "");
          const def = defaults[key];
          return { name: key, type: tidy(x.type.getText()), required: !x.questionToken, ...(def ? { def } : {}), ...(slots.includes(key) ? { slot: true } : {}) };
        });
        for (const s of slots) if (!props.some((x) => x.name === s)) props.push({ name: `#${s}`, type: "slot", required: false });
        for (const e of new Set([...emits, ...inline])) props.push({ name: `@${e}`, type: "event", required: false });
        out[name] = { kind: "view", props };
      }
    });
  }
  return out;
}

const sources = {
  vue: { read: vue, ui: "ui-vue/packages/ui/src/components", "corporate-ui": "ui-vue/packages/corporate-ui/src/components" },
  kotlin: { read: kotlin, ui: "ui-compose/ui/src/commonMain", "corporate-ui": "ui-compose/corporate-ui/src/commonMain" },
  swift: { read: swift, ui: "ui-swift/Sources/InnomartUI", "corporate-ui": "ui-swift/Sources/InnomartCorporateUI" },
  flutter: { read: dart, ui: "ui-flutter/packages/innomart_ui/lib", "corporate-ui": "ui-flutter/packages/innomart_corporate_ui/lib" },
};
for (const [platform, s] of Object.entries(sources))
  for (const lib of ["ui", "corporate-ui"]) {
    const all = s.read(join(from, s[lib]));
    // List<Item> = emptyList(): угловая скобка перед знаком равенства мешает разбору.
    for (const { props = [] } of Object.values(all))
      for (const p of props) {
        const m = p.def === undefined && p.type.match(/^(.*\S) = (.+)$/s);
        if (m) Object.assign(p, { type: m[1], required: false, def: m[2] });
      }
    mkdirSync(`api/${lib}`, { recursive: true });
    writeFileSync(`api/${lib}/${platform}.json`, JSON.stringify(all, null, 1) + "\n");
    console.log(platform, lib, Object.keys(all).length);
  }
