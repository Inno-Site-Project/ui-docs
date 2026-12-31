import { cn } from "@innomart/ui";
import * as React from "react";
import type { ExampleRef, LibId } from "../content/types";
import { platforms, type Platform } from "../content/platforms";
import type { Code } from "./App";
import { Check, Clock, Copy, ExternalLink, Monitor, Smartphone } from "./icons";
import { useLang, useSay } from "./lang";
import { base } from "./routes";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const say = useSay();
  const [done, setDone] = React.useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className={cn("flex h-9 cursor-pointer items-center gap-2 rounded-[10px] bg-white/10 px-3 text-[13px] font-semibold text-white hover:bg-white/20 [&_svg]:size-4", className)}
    >
      {done ? <Check /> : <Copy />}
      <span aria-live="polite">{done ? say(["Скопировано", "Copied"]) : say(["Копировать", "Copy"])}</span>
    </button>
  );
}

export function CodeBox({ code, className }: { code: Code; className?: string }) {
  return (
    <div className={cn("code flex items-start overflow-hidden rounded-xl bg-[#17171a] text-white", className)}>
      <div className="min-w-0 flex-1" dangerouslySetInnerHTML={{ __html: code.html }} />
      <CopyButton text={code.text} className="m-3 shrink-0 max-sm:[&>span]:sr-only" />
    </div>
  );
}

/* Платформа выбирается один раз: переключаются все вкладки страницы, выбор помнит браузер. */
const listeners = new Set<() => void>();
let chosen: Platform = "react";
let loaded = false;
function subscribe(fn: () => void) {
  listeners.add(fn);
  if (!loaded) {
    loaded = true;
    const saved = localStorage.getItem("platform") as Platform | null;
    if (saved && platforms.some((p) => p.id === saved) && saved !== chosen) {
      chosen = saved;
      queueMicrotask(() => listeners.forEach((f) => f()));
    }
  }
  return () => void listeners.delete(fn);
}
export function choosePlatform(id: Platform) {
  chosen = id;
  localStorage.setItem("platform", id);
  listeners.forEach((f) => f());
}
export const usePlatform = () => React.useSyncExternalStore(subscribe, () => chosen, () => "react" as Platform);

export function PlatformTabs({ dark, label }: { dark?: boolean; label: string }) {
  const now = usePlatform();
  const say = useSay();
  return (
    <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
      {platforms.map((p) => (
        <button
          key={p.id}
          type="button"
          role="tab"
          aria-selected={p.id === now}
          title={p.status === "progress" ? say(["В работе", "In progress"]) : undefined}
          onClick={() => choosePlatform(p.id)}
          onKeyDown={(e) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!step) return;
            const i = (platforms.indexOf(p) + step + platforms.length) % platforms.length;
            choosePlatform(platforms[i].id);
            (e.currentTarget.parentElement?.children[i] as HTMLElement).focus();
          }}
          tabIndex={p.id === now ? 0 : -1}
          className={cn(
            "flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] px-3.5 text-[14px] font-semibold",
            dark ? "text-white/65 hover:text-white aria-selected:bg-white/15 aria-selected:text-white" : "text-muted-foreground hover:text-foreground aria-selected:bg-primary aria-selected:text-primary-foreground",
          )}
        >
          {p.name}
          {p.status === "progress" && <Clock className="size-3.5 opacity-70" aria-label={say(["в работе", "in progress"])} />}
        </button>
      ))}
    </div>
  );
}

/** Окно с живым примером. Отдельная страница: у двух библиотек разные цвета и стили. */
function Preview({ lib, example, phone, title }: { lib: LibId; example: ExampleRef; phone: boolean; title: string }) {
  const lang = useLang();
  const frame = React.useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = React.useState(example.height ?? 160);
  React.useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin === location.origin && e.source === frame.current?.contentWindow && typeof e.data?.height === "number") setHeight(Math.max(example.height ?? 0, e.data.height));
    };
    addEventListener("message", on);
    return () => removeEventListener("message", on);
  }, [example.height]);
  // Части сайта показываем как на компьютере: окно шириной 1240px, уменьшенное до места на странице.
  const box = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    if (!example.wide || !box.current) return;
    const seen = new ResizeObserver(([e]) => setScale(e.contentRect.width >= 640 ? Math.min(1, e.contentRect.width / 1240) : 1));
    seen.observe(box.current);
    return () => seen.disconnect();
  }, [example.wide]);
  const small = scale < 1 && !phone;
  return (
    <div ref={box} className={cn("flex overflow-hidden rounded-xl bg-background", !small && "justify-center")} style={small ? { height: height * scale } : undefined}>
      <iframe ref={frame} title={title} loading="lazy" src={previewUrl(lib, example, lang)} style={small ? { height, width: 1240, maxWidth: "none", transform: `scale(${scale})`, transformOrigin: "0 0", flexShrink: 0 } : { height }} className={cn("block w-full border-0 transition-[max-width]", phone ? "max-w-[390px]" : "max-w-full")} />
    </div>
  );
}
export const previewUrl = (lib: LibId, example: { id: string; wide?: boolean }, lang: string) => `${base}preview/${lib}/index.html?e=${example.id}&l=${lang}${example.wide ? "&wide" : ""}`;

export function ExampleBlock({ lib, example, code, heading = true }: { lib: LibId; example: ExampleRef; code: Partial<Record<string, Code>>; heading?: boolean }) {
  const say = useSay();
  const lang = useLang();
  const now = usePlatform();
  const platform = platforms.find((p) => p.id === now)!;
  const shown = code[now];
  const [phone, setPhone] = React.useState(false);
  const title = say(example.title);
  const tool = "flex size-9 cursor-pointer items-center justify-center rounded-[12px] text-muted-foreground hover:text-foreground aria-pressed:bg-surface aria-pressed:text-foreground [&_svg]:size-[18px]";
  return (
    <section id={example.id} className="overflow-hidden rounded-2xl bg-card">
      <div className="flex items-center gap-1 px-6 pt-5 pb-3 max-sm:px-4">
        {heading && <h2 className="type-display min-w-0 flex-1 text-lg">{title}</h2>}
        <span className="ml-auto flex max-sm:hidden">
          <button type="button" aria-pressed={!phone} aria-label={say(["Во всю ширину", "Full width"])} onClick={() => setPhone(false)} className={tool}>
            <Monitor />
          </button>
          <button type="button" aria-pressed={phone} aria-label={say(["Ширина телефона", "Phone width"])} onClick={() => setPhone(true)} className={tool}>
            <Smartphone />
          </button>
        </span>
        <a href={previewUrl(lib, example, lang)} target="_blank" rel="noopener" aria-label={say(["Открыть пример отдельно", "Open the example separately"])} className={tool}>
          <ExternalLink />
        </a>
      </div>
      {example.note && <p className="-mt-1 px-6 pb-4 text-[15px] text-muted-foreground max-sm:px-4">{say(example.note)}</p>}
      <div className="px-3">
        <Preview lib={lib} example={example} phone={phone} title={title} />
      </div>
      <div className="m-3 overflow-hidden rounded-xl bg-[#17171a] text-white">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 p-2">
          <PlatformTabs dark label={say(["Платформа", "Platform"])} />
          {shown && <CopyButton text={shown.text} className="shrink-0 max-sm:[&>span]:sr-only" />}
        </div>
        {shown ? (
          <div className="code max-h-[460px] overflow-y-auto scrollbar-thin" dangerouslySetInnerHTML={{ __html: shown.html }} />
        ) : (
          <p className="px-6 py-7 text-[15px] text-white/75">
            {platform.status === "progress"
              ? say([`Библиотека для ${platform.name} пока в работе. Код появится здесь, когда она выйдет.`, `The ${platform.name} library is still in progress. The code will appear here once it is released.`])
              : say([`Примера для ${platform.name} пока нет.`, `There is no ${platform.name} example yet.`])}
          </p>
        )}
      </div>
    </section>
  );
}
