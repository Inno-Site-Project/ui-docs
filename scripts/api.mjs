/* Свойства компонентов прямо из исходников библиотек: имя, тип, обязательность, значение по умолчанию.
   Пояснения к ним лежат в src/content/props.ts, их полноту проверяет scripts/check.mjs. */
import { mkdirSync, writeFileSync } from "node:fs";
import ts from "typescript";

const libs = { ui: "@innomart/ui", "corporate-ui": "@innomart/corporate-ui" };
/* Из свойств Radix показываем только те, ради которых компонент открывают. */
const radix = new Set("value defaultValue onValueChange checked defaultChecked onCheckedChange pressed defaultPressed onPressedChange open defaultOpen onOpenChange type collapsible disabled required name min max step side align sideOffset onSelect modal delayDuration asChild".split(" "));

const files = Object.values(libs).map((p) => `node_modules/${p}/src/index.ts`);
const program = ts.createProgram(files, { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2023, strict: true, skipLibCheck: true, noEmit: true, types: [] });
const checker = program.getTypeChecker();
const flags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

const clean = (s) =>
  s
    .replace(/\s+/g, " ")
    .replace(/import\("[^"]+"\)\./g, "")
    .replace(/React\./g, "")
    .replace(/ \| undefined/g, "")
    .replace(/\{ bivarianceHack\((.*?)\): void; \}\['bivarianceHack'\]/g, "($1) => void")
    .replace(/\bCheckedState\b/g, 'boolean | "indeterminate"')
    .replace(/\s+/g, " ");

function typeOf(prop, node, name) {
  const fixed = byHand[`${name}.${prop.name}`];
  if (fixed) return fixed;
  const decl = prop.valueDeclaration;
  // Написанный в исходнике тип читается лучше развёрнутого, если это не имя без объяснения.
  if (decl && ts.isPropertySignature(decl) && decl.type) {
    const text = clean(decl.type.getText());
    if (!/^[A-Z]\w*$/.test(text) || /^(ReactNode|Tone)$/.test(text)) return text === "Tone" ? expand(prop, node) : text;
  }
  return expand(prop, node);
}
function expand(prop, node) {
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, node));
  if (type.isUnion() && type.types.every((t) => t.isStringLiteral() || t.isNumberLiteral())) return type.types.map((t) => JSON.stringify(t.value)).join(" | ");
  const text = clean(checker.typeToString(type, node, flags));
  if (text === "false | true" || text === "true | false") return "boolean";
  if (/^(string \| number|ReactNode)/.test(text) && text.includes("ReactElement")) return "ReactNode";
  return text;
}

function defaultsOf(decl) {
  const out = {};
  const visit = (n) => {
    if (ts.isParameter(n) && ts.isObjectBindingPattern(n.name))
      for (const el of n.name.elements) if (el.initializer) out[(el.propertyName ?? el.name).getText()] = el.initializer.getText().replace(/\s+/g, " ");
  };
  const fn = decl && (ts.isFunctionDeclaration(decl) ? decl : ts.isVariableDeclaration(decl) ? decl.initializer : null);
  if (!fn) return out;
  if (ts.isCallExpression(fn)) fn.arguments.forEach((a) => a.parameters?.forEach(visit));
  else fn.parameters?.forEach(visit);
  return out;
}

/* Типы, которые проверка TypeScript разворачивает нечитаемо. */
const byHand = {
  "Accordion.type": '"single" | "multiple"',
  "Accordion.value": "string | string[]",
  "Accordion.defaultValue": "string | string[]",
  "Accordion.onValueChange": "(value: string | string[]) => void",
  "RadioGroup.name": "string",
  "RadioGroup.required": "boolean",
  "RadioGroup.disabled": "boolean",
  "RadioGroup.onValueChange": "(value: string) => void",
  "RadioGroup.value": "string",
  "InputGroup.prefix": "ReactNode",
  "LinkProvider.component": "ElementType",
  "Heading.as": "ElementType",
  "Tooltip.children": "ReactElement",
  "CookieNotice.onDecline": "() => void",
  "Segmented.value": "T extends string",
};
const byHandDefaults = { "Button.variant": '"primary"', "Button.size": '"md"', "Town.tone": '"quiet"', "Street.tone": '"quiet"', "Tiles.tone": '"quiet"', "RouteLine.tone": '"quiet"', "TimePicker.defaultValue": '"09:00"', "Button.arrow": "false" };
/* Типы библиотеки, на которые ссылаются свойства: их показываем под таблицей. */
function collectTypes(pkg) {
  const map = {};
  for (const f of program.getSourceFiles()) {
    if (!f.fileName.includes(`/${pkg}/src/components/`)) continue;
    for (const st of f.statements) if (ts.isTypeAliasDeclaration(st) && ts.isTypeLiteralNode(st.type)) map[st.name.text] = clean(st.type.members.map((m) => m.getText()).join(" ")).replace(/;?$/, "");
  }
  return map;
}

const result = {};
for (const [lib, pkg] of Object.entries(libs)) {
  const file = program.getSourceFile(`node_modules/${pkg}/src/index.ts`);
  const components = {};
  const helpers = [];
  for (const sym of checker.getExportsOfModule(checker.getSymbolAtLocation(file))) {
    const real = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    if (!(real.flags & ts.SymbolFlags.Value)) continue;
    const name = sym.name;
    const decl = real.valueDeclaration;
    const type = checker.getTypeOfSymbolAtLocation(real, decl ?? file);
    const sig = type.getCallSignatures().find((s) => s.parameters.length <= 2);
    if (!/^[A-Z][a-zA-Z]*$/.test(name) || !sig) {
      helpers.push(name);
      continue;
    }
    const param = sig.parameters[0];
    const props = [];
    let base = "";
    if (param) {
      const at = decl ?? file;
      const pt = checker.getTypeOfSymbolAtLocation(param, at);
      const defaults = defaultsOf(decl);
      const all = pt.isUnion() ? [...new Map(pt.types.flatMap((t) => checker.getPropertiesOfType(t)).map((p) => [p.name, p])).values()] : checker.getPropertiesOfType(pt);
      for (const p of all) {
        const from = (p.declarations ?? []).map((d) => d.getSourceFile().fileName);
        const own = from.some((f) => f.includes(`/${pkg}/src/`));
        const fromRadix = from.some((f) => f.includes("/@radix-ui/")) && radix.has(p.name);
        if ((!own && !fromRadix) || p.name === "className" || p.name === "ref" || p.name === "key") continue;
        if (!own && p.name === "asChild" && !/Trigger|Close/.test(name)) continue;
        props.push({ name: p.name, type: typeOf(p, at, name), required: !(p.flags & ts.SymbolFlags.Optional), ...(byHandDefaults[`${name}.${p.name}`] ?? defaults[p.name] ? { def: byHandDefaults[`${name}.${p.name}`] ?? defaults[p.name] } : {}) });
      }
      const text = [...(decl?.getText().slice(0, 2500).matchAll(/ComponentProps(?:WithoutRef)?<typeof (\w+)(?:\.(\w+))?>|ComponentProps<"(\w+)">|React\.(\w+)HTMLAttributes<HTML(\w*)Element>|forwardRef<HTML(\w+)Element/g) ?? [])][0];
      if (/^T[hd]$/.test(name)) base = `<${name.toLowerCase()}>`;
      else if (name === "THead") base = "<thead>";
      else if (text) base = text[3] ? `<${text[3]}>` : text[5] !== undefined ? tag(text[5]) : text[6] ? tag(text[6]) : text[2] ? `Radix ${radixName(decl, text[1])}.${text[2]}` : text[1];
      if (!text && decl && ts.isVariableDeclaration(decl) && decl.initializer && ts.isPropertyAccessExpression(decl.initializer)) base = `Radix ${radixName(decl, decl.initializer.expression.getText())}.${decl.initializer.name.text}`;
    }
    props.sort((a, b) => Number(b.required) - Number(a.required));
    components[name] = { props, ...(base ? { base } : {}) };
  }
  const known = collectTypes(pkg);
  for (const c of Object.values(components)) {
    const found = {};
    const look = (text) => {
      for (const [, id] of text.matchAll(/\b([A-Z]\w+)\b/g)) if (known[id] && !found[id]) (found[id] = known[id], look(known[id]));
    };
    c.props.forEach((p) => look(p.type));
    if (Object.keys(found).length) c.types = found;
  }
  result[lib] = { version: JSON.parse(ts.sys.readFile(`node_modules/${pkg}/package.json`)).version, components, helpers };
}

function tag(name) {
  const map = { "": "element", Div: "div", Button: "button", Input: "input", TextArea: "textarea", Label: "label", Table: "table", TableSection: "thead", TableRow: "tr", TableCell: "td", Anchor: "a", Heading: "h2" };
  return `<${map[name] ?? name.toLowerCase()}>`;
}
function radixName(decl, alias) {
  for (const st of decl.getSourceFile().statements)
    if (ts.isImportDeclaration(st) && st.moduleSpecifier.text === "radix-ui")
      for (const el of st.importClause.namedBindings.elements) if (el.name.text === alias) return (el.propertyName ?? el.name).text;
  return alias;
}

mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/api.json", JSON.stringify(result, null, 1));
for (const [lib, r] of Object.entries(result)) console.log(`${lib}: компонентов ${Object.keys(r.components).length}, функций ${r.helpers.length}`);

/* Цвета из tokens.css: светлая и тёмная тема. */
const tokens = {};
for (const [lib, pkg] of Object.entries(libs)) {
  const css = ts.sys.readFile(`node_modules/${pkg}/styles/tokens.css`).replace(/\/\*[\s\S]*?\*\//g, "");
  const block = (selector) => Object.fromEntries([...(css.split(new RegExp(`\\n${selector} \\{`))[1] ?? "").split("\n}")[0].matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const light = block(":root");
  tokens[lib] = { light, dark: { ...light, ...block("\\.dark") } };
}
writeFileSync("src/generated/tokens.json", JSON.stringify(tokens, null, 1));
