import { Card, CardBody, TooltipProvider, ToastProvider, UiLocaleProvider } from "@innomart/ui";
import { ComponentView } from "./Component";
import { GuideView } from "./Guides";
import { Home } from "./Home";
import { LangContext } from "./lang";
import { pick, url, type Route } from "./routes";
import { Shell } from "./Shell";

export type Code = { html: string; text: string };
export type ApiProp = { name: string; type: string; required?: boolean; def?: string; about?: [string, string] };
export type ApiEntry = { props: ApiProp[]; base?: string; types?: Record<string, string> };
export type PageData = {
  code: Record<string, Partial<Record<string, Code>>>;
  snippets: Record<string, Code>;
  api: Partial<Record<string, Record<string, ApiEntry>>>;
  release: Record<string, string | null>;
  version?: string;
  tokens?: { light: Record<string, string>; dark: Record<string, string> };
};

export function App({ route, data }: { route: Route; data: PageData }) {
  return (
    <LangContext value={route.lang}>
      <UiLocaleProvider locale={route.lang}>
        <TooltipProvider>
          <ToastProvider>
            <Shell route={route}>
              {route.kind === "home" && <Home />}
              {route.kind === "guide" && <GuideView route={route} data={data} />}
              {route.kind === "component" && <ComponentView route={route} data={data} />}
              {route.kind === "missing" && (
                <Card>
                  <CardBody className="grid gap-3">
                    <h1 className="type-display text-2xl">Страницы нет / Page not found</h1>
                    <p>
                      <a className="underline" href={url({ kind: "home", lang: "ru" })}>{pick("ru", ["На главную", ""])}</a>{" "}
                      <a className="underline" href={url({ kind: "home", lang: "en" })}>Home</a>
                    </p>
                  </CardBody>
                </Card>
              )}
            </Shell>
          </ToastProvider>
        </TooltipProvider>
      </UiLocaleProvider>
    </LangContext>
  );
}
