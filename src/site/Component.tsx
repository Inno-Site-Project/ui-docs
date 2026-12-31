import { Badge, Card, CardBody, CardHeader } from "@innomart/ui";
import { platforms, type Platform } from "../content/platforms";
import { propAbout } from "../content/native-props";
import type { ApiEntry, PageData } from "./App";
import { CodeBox, ExampleBlock, usePlatform } from "./Code";
import type { LibId } from "../content/types";
import { useSay } from "./lang";
import { pageOf, type Route } from "./routes";

const mono = "font-mono text-[13px] leading-5";

function ApiCard({ name, entry, platform }: { name: string; entry: ApiEntry; platform: Platform }) {
  const say = useSay();
  const native = entry.base?.startsWith("<");
  return (
    <Card id={`api-${name}`}>
      <CardHeader title={name} />
      <CardBody className="grid gap-4">
        {entry.props.length > 0 && (
          <dl className="divide-y divide-border">
            {entry.props.map((p) => {
              const about = p.about ?? propAbout(platform, name, p.name);
              return (
                <div key={p.name} className="grid gap-x-5 gap-y-1 py-3 first:pt-0 md:grid-cols-[190px_minmax(0,1fr)]">
                  <dt className="flex flex-wrap items-center gap-2 self-start">
                    <code className={`${mono} font-semibold`}>{p.name}</code>
                    {p.required && <Badge tone="brand" className="h-5 px-2 text-xs">{say(["нужно", "required"])}</Badge>}
                  </dt>
                  <dd className="min-w-0 text-[15px]">
                    {about && <span className="block">{say(about)}</span>}
                    <span className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-muted-foreground">
                      <code className={`${mono} min-w-0 break-words`}>{p.type}</code>
                      {p.def !== undefined && (
                        <span className="text-[13px]">
                          {say(["по умолчанию", "default"])} <code className={mono}>{p.def}</code>
                        </span>
                      )}
                    </span>
                    {p.values && <code className={`${mono} mt-1 block break-words text-muted-foreground`}>{p.values.join(", ")}</code>}
                  </dd>
                </div>
              );
            })}
          </dl>
        )}
        {entry.types && <CodeBox code={typeCode(entry.types)} />}
        {(platform === "react" || (platform === "vue" && entry.base) || !entry.props.length) && <p className="text-sm text-muted-foreground">
          {entry.base
            ? native
              ? say([`Принимает и все свойства ${entry.base}.`, `Also takes every ${entry.base} attribute.`])
              : entry.base.startsWith("Radix")
                ? say([`Построен на ${entry.base} и принимает все его свойства.`, `Built on ${entry.base} and takes all of its props.`])
                : say([`Принимает и все свойства ${entry.base}.`, `Also takes every ${entry.base} prop.`])
            : entry.props.length
              ? say(["Внешние классы принимает className.", "Extra classes go into className."])
              : say(["Своих свойств нет.", "No props of its own."])}
        </p>}
      </CardBody>
    </Card>
  );
}

function typeCode(types: Record<string, string>) {
  const text = Object.entries(types)
    .map(([n, body]) => `type ${n} = {\n${body.split(/;\s+(?![^{]*\})/).map((l) => `  ${l};`).join("\n")}\n};`)
    .join("\n\n");
  const html = `<pre><code>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</code></pre>`;
  return { text, html };
}

/** Строка подключения. Базовые импорты Compose, SwiftUI и Flutter в примерах не показаны. */
export function importLine(platform: Platform, lib: LibId, names: string[] = []) {
  const corporate = lib === "corporate-ui";
  if (platform === "kotlin") return corporate ? "import uz.innomart.corporate.*\nimport uz.innomart.ui.*" : "import uz.innomart.ui.*";
  if (platform === "swift") return corporate ? "import InnomartCorporateUI\nimport InnomartUI" : "import InnomartUI";
  if (platform === "flutter") return corporate ? "import 'package:innomart_corporate_ui/innomart_corporate_ui.dart';" : "import 'package:innomart_ui/innomart_ui.dart';";
  return `import { ${names.slice(0, 6).join(", ")}${names.length > 6 ? ", …" : ""} } from "@innomart/${lib}${platform === "vue" ? "-vue" : ""}"`;
}

export function ComponentView({ route, data }: { route: Extract<Route, { kind: "component" }>; data: PageData }) {
  const say = useSay();
  const page = pageOf(route.lib, route.slug);
  const now = usePlatform();
  const own = data.api[now];
  const api = own ?? {};
  const names = now === "react" ? page.api.filter((n) => api[n]) : Object.keys(api);
  const platform = platforms.find((p) => p.id === now)!;
  const mine = names.filter((n) => /^[A-Z]/.test(n));
  const notes = [...(page.notes ?? []), ...(now === "react" || now === "vue" ? (page.webNotes ?? []) : []), ...(now === "react" ? (page.reactNotes ?? []) : [])];
  const line = importLine(now, route.lib, mine);
  return (
    <>
      <div className="px-2 pt-2 pb-3">
        <h1 className="type-display text-[28px] leading-9 text-balance sm:text-[34px] sm:leading-[42px]">{say(page.title)}</h1>
        <p className="mt-2 max-w-[68ch] text-[17px] leading-7 text-foreground-2">{say(page.lead)}</p>
        {names.length > 0 && <p className="mt-3 overflow-x-auto whitespace-pre font-mono text-[13px] text-muted-foreground">{line}</p>}
      </div>
      {page.examples.map((e) => (
        <ExampleBlock key={e.id} lib={route.lib} example={e} code={data.code[e.id] ?? {}} />
      ))}
      {notes.length > 0 && (
        <Card>
          <CardHeader title={say(["Важно знать", "Good to know"])} />
          <CardBody>
            <ul className="grid list-disc gap-2.5 pl-5 text-base marker:text-brand">
              {notes.map((n) => (
                <li key={n[0]}>{say(n)}</li>
              ))}
            </ul>
          </CardBody>
        </Card>
      )}
      <div className="px-2 pt-6 pb-1">
        <h2 className="type-display text-2xl">{say(["Свойства", "Props"])}</h2>
        {!names.length && (
          <p className="mt-1 text-[15px] text-muted-foreground">
            {say([`На ${platform.name} этого компонента нет.`, `${platform.name} does not have this component.`])}
          </p>
        )}
      </div>
      {names.map((n) => (
        <ApiCard key={n} name={n} entry={api[n]} platform={now} />
      ))}
    </>
  );
}
