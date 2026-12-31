import { Button, cn, Dialog, DialogBody, DialogContent, DialogHeader, Kbd, SearchInput, Sheet, SheetBody, SheetContent, SheetHeader, SheetTrigger, Tooltip } from "@innomart/ui";
import { Github, Menu, Moon, Search, Sun } from "./icons";
import * as React from "react";
import { useLang, useSay } from "./lang";
import { guides, langs, libIds, libs, pageOf, routes, titleOf, url, type Lang, type Route } from "./routes";

const itemClass = "flex min-h-10 items-center rounded-md px-3.5 py-2 text-[15px] leading-5 font-medium text-muted-foreground transition-colors hover:text-foreground";

function Nav({ route }: { route: Route }) {
  const say = useSay();
  const lang = useLang();
  const lib = "lib" in route ? route.lib : null;
  const link = (r: Route, title: string) => {
    const on = url(r) === url(route);
    return (
      <a key={url(r)} href={url(r)} aria-current={on ? "page" : undefined} className={cn(itemClass, on && "bg-card font-semibold text-foreground max-lg:bg-surface")}>
        {title}
      </a>
    );
  };
  return (
    <nav aria-label={say(["Разделы документации", "Documentation sections"])} className="grid gap-5">
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-2 p-1">
        {libIds.map((id) => (
          <a key={id} href={url({ kind: "guide", lang, lib: id, slug: "" })} aria-current={id === lib ? "true" : undefined} className={cn("flex h-9 items-center justify-center rounded-[12px] text-[14px] font-semibold", id === lib ? "bg-card" : "text-muted-foreground hover:text-foreground")}>
            {id === "ui" ? "InnoMart UI" : "Corporate UI"}
          </a>
        ))}
      </div>
      {lib && (
        <>
          <div className="grid gap-0.5">{guides.map((g) => link({ kind: "guide", lang, lib, slug: g.slug }, say(g.title)))}</div>
          {libs[lib].groups.map((g) => (
            <div key={g.id} className="grid gap-0.5">
              <p className="px-3.5 pb-1 text-xs font-semibold text-foreground">{say(g.title)}</p>
              {libs[lib].pages.filter((p) => p.group === g.id).map((p) => link({ kind: "component", lang, lib, slug: p.slug }, say(p.title)))}
            </div>
          ))}
        </>
      )}
    </nav>
  );
}

function SearchDialog() {
  const say = useSay();
  const lang = useLang();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        setOpen(true);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  const all = React.useMemo(
    () =>
      routes
        .filter((r) => r.lang === lang && r.kind !== "home")
        .map((r) => {
          const page = r.kind === "component" ? pageOf(r.lib, r.slug) : null;
          const [title, lib] = titleOf(r).split(" | ");
          // Ищем на обоих языках и по именам компонентов.
          return { href: url(r), title, lib, names: page?.api.slice(0, 4).join(", ") ?? "", text: [title, page?.title.join(" "), page?.api.join(" "), lib].join(" ").toLowerCase() };
        }),
    [lang],
  );
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = (words.length ? all.filter((r) => words.every((w) => r.text.includes(w))) : all).slice(0, 12);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex h-[46px] min-w-0 cursor-pointer items-center gap-2.5 rounded-lg bg-card px-4 text-left text-[15px] text-muted-foreground hover:text-foreground max-sm:w-[46px] max-sm:justify-center max-sm:px-0 sm:w-[340px]" aria-label={say(["Найти компонент", "Find a component"])}>
        <Search className="size-[18px] shrink-0" />
        <span className="flex-1 truncate max-sm:hidden">{say(["Найти компонент", "Find a component"])}</span>
        <Kbd className="max-sm:hidden">Ctrl K</Kbd>
      </button>
      <Dialog open={open} onOpenChange={(v) => { setOpen(v); setQuery(""); setActive(0); }}>
        <DialogContent className="top-[12vh] translate-y-0" size="md">
          <DialogHeader title={say(["Поиск", "Search"])} />
          <DialogBody className="grid gap-3">
            <SearchInput
              autoFocus
              value={query}
              onChange={(v) => { setQuery(v); setActive(0); }}
              placeholder={say(["Кнопка, Select, дата", "Button, Select, date"])}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((active + (e.key === "ArrowDown" ? 1 : -1) + found.length) % Math.max(1, found.length));
                } else if (e.key === "Enter" && found[active]) location.href = found[active].href;
              }}
            />
            <div className="grid max-h-[46vh] gap-0.5 overflow-y-auto">
              {found.map((r, i) => (
                <a key={r.href} href={r.href} onMouseMove={() => setActive(i)} className={cn("flex items-center gap-3 rounded-md px-3 py-2.5", i === active && "bg-surface")}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold">{r.title}</span>
                    {r.names && <span className="block truncate font-mono text-xs text-muted-foreground">{r.names}</span>}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">{r.lib}</span>
                </a>
              ))}
              {!found.length && <p className="px-3 py-6 text-center text-sm text-muted-foreground">{say(["Ничего не нашлось", "Nothing found"])}</p>}
            </div>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ThemeButton() {
  const say = useSay();
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  };
  return (
    <Tooltip content={say(["Светлая или тёмная тема", "Light or dark theme"])} side="bottom">
      <Button variant="outline" size="icon" onClick={toggle} aria-label={say(["Сменить тему", "Switch theme"])}>
        <Moon className="dark:hidden" />
        <Sun className="hidden dark:block" />
      </Button>
    </Tooltip>
  );
}

const langName: Record<Lang, string> = { ru: "Русский", en: "English" };

export function Shell({ route, children }: { route: Route; children: React.ReactNode }) {
  const say = useSay();
  const lang = useLang();
  const other = langs.find((l) => l !== lang)!;
  const repo = "lib" in route ? libs[route.lib].repo : "https://github.com/Inno-Site-Project/ui-docs";
  const hasNav = "lib" in route;
  // Раздел, который открыт, должен быть виден в длинном списке слева.
  const aside = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    const now = aside.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (now && aside.current && now.offsetTop > aside.current.clientHeight - 120) aside.current.scrollTop = now.offsetTop - aside.current.clientHeight / 2;
  }, []);
  return (
    <div className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-6">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2">
        {say(["К содержимому", "Skip to content"])}
      </a>
      <header className="sticky top-0 z-30 -mx-4 flex h-[78px] items-center gap-2 bg-background/90 px-4 backdrop-blur-md sm:-mx-6 sm:gap-3 sm:px-6">
        {hasNav && (
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label={say(["Разделы", "Sections"])}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader title={say(["Разделы", "Sections"])} />
              <SheetBody>
                <Nav route={route} />
              </SheetBody>
            </SheetContent>
          </Sheet>
        )}
        <a href={url({ kind: "home", lang })} className="mr-auto flex min-w-0 items-center gap-3 lg:w-64 lg:flex-none">
          <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="size-10 shrink-0" />
          <span className="type-display truncate text-[17px] max-[420px]:hidden">InnoMart UI</span>
        </a>
        <SearchDialog />
        <span className="flex gap-2 lg:ml-auto">
          <Button asChild variant="outline" className="px-3.5">
            <a href={url({ ...route, lang: other })} hrefLang={other} lang={other} aria-label={langName[other]}>
              {other === "ru" ? "RU" : "EN"}
            </a>
          </Button>
          <ThemeButton />
          <Button asChild variant="outline" size="icon" className="max-sm:hidden">
            <a href={repo} target="_blank" rel="noopener noreferrer" aria-label={say(["Исходники на GitHub", "Source on GitHub"])}>
              <Github />
            </a>
          </Button>
        </span>
      </header>
      <div className={cn(hasNav && "lg:grid lg:grid-cols-[256px_minmax(0,1fr)] lg:gap-6")}>
        {hasNav && (
          <aside ref={aside} className="sticky top-[78px] h-[calc(100dvh-78px)] overflow-y-auto pb-10 scrollbar-thin max-lg:hidden">
            <Nav route={route} />
          </aside>
        )}
        <main id="content" className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3.5">
          {children}
          {hasNav && <Neighbours route={route} />}
        </main>
      </div>
    </div>
  );
}

function Neighbours({ route }: { route: Route }) {
  const say = useSay();
  const list = routes.filter((r) => r.lang === route.lang && "lib" in r && "lib" in route && r.lib === route.lib);
  const at = list.findIndex((r) => url(r) === url(route));
  const cell = (r: Route | undefined, label: string, right?: boolean) =>
    r ? (
      <a href={url(r)} className={cn("rounded-2xl bg-card px-6 py-4 hover:bg-control-hover", right && "text-right")}>
        <span className="block text-sm text-muted-foreground">{label}</span>
        <span className="block font-semibold">{titleOf(r).split(" | ")[0]}</span>
      </a>
    ) : (
      <span />
    );
  return (
    <div className="mt-4 grid grid-cols-2 gap-3.5">
      {cell(list[at - 1], say(["Назад", "Previous"]))}
      {cell(list[at + 1], say(["Дальше", "Next"]), true)}
    </div>
  );
}
