import { Badge, Button, Cover, SettingRow, Card, CardBody, CardHeader } from "@innomart/ui";
import { isReleased, platforms } from "../content/platforms";
import type { LibId, Text } from "../content/types";
import { previewUrl } from "./Code";
import { useLang, useSay } from "./lang";
import { libIds, libs, url } from "./routes";

const about: Record<LibId, { title: Text; text: Text; example: string; wide: boolean; size: [number, number] }> = {
  ui: { title: ["InnoMart UI", "InnoMart UI"], text: ["Для приложений, кабинетов и панелей управления", "For apps, accounts and dashboards"], example: "stats-chart", wide: false, size: [560, 296] },
  "corporate-ui": { title: ["InnoMart Corporate UI", "InnoMart Corporate UI"], text: ["Для сайтов компаний в стиле innomart.uz", "For company websites in the innomart.uz style"], example: "first-page", wide: true, size: [1240, 640] },
};

/** Живой пример, уменьшенный до ширины карточки: только для вида, нажать в нём ничего нельзя. */
function Miniature({ lib }: { lib: LibId }) {
  const lang = useLang();
  const { example, wide, size } = about[lib];
  return (
    <div className="@container relative overflow-hidden rounded-xl bg-background" style={{ aspectRatio: `${size[0]} / ${size[1]}` }} aria-hidden inert>
      <iframe title="" tabIndex={-1} src={previewUrl(lib, { id: example, wide }, lang)} scrolling="no" className="absolute top-0 left-0 origin-top-left border-0" style={{ width: size[0], height: size[1], transform: `scale(calc(100cqw / ${size[0]}px))` }} />
    </div>
  );
}

export function Home() {
  const say = useSay();
  const lang = useLang();
  return (
    <>
      <Cover className="py-9" title={say(["Компоненты InnoMart для сайтов и приложений", "InnoMart components for websites and apps"])} description={say(["Две открытые библиотеки с примерами, кодом и описанием каждого свойства. Лицензия MIT.", "Two open libraries with examples, code and every prop explained. MIT licence."])}>
        <Button asChild variant="dark">
          <a href={url({ kind: "guide", lang, lib: "ui", slug: "" })}>{say(["Установить", "Install"])}</a>
        </Button>
      </Cover>
      <div className="grid gap-3.5 lg:grid-cols-2">
        {libIds.map((id) => (
          <a key={id} href={url({ kind: "guide", lang, lib: id, slug: "" })} className="group flex flex-col gap-5 rounded-2xl bg-card p-4 transition-shadow hover:shadow-pop">
            <Miniature lib={id} />
            <span className="px-3 pb-2">
              <span className="type-display block text-xl">{say(about[id].title)}</span>
              <span className="mt-1 block text-muted-foreground">{say(about[id].text)}</span>
              <span className="mt-3 block text-[15px] font-semibold text-brand-soft-foreground">{say([`Разделов с компонентами: ${libs[id].pages.length}`, `${libs[id].pages.length} component pages`])}</span>
            </span>
          </a>
        ))}
      </div>
      <Card>
        <CardHeader title={say(["Платформы", "Platforms"])} description={say(["Один вид, одни компоненты и свойства на всех платформах", "The same look, components and props on every platform"])} />
        <CardBody>
          {platforms.map((p) => (
            <SettingRow key={p.id} title={p.name} description={say(p.about)}>
              <Badge tone={isReleased(p.id) ? "success" : "warning"}>{isReleased(p.id) ? say(["Можно ставить", "Available"]) : say([`Скоро в ${p.registry}`, `Coming to ${p.registry}`])}</Badge>
            </SettingRow>
          ))}
        </CardBody>
      </Card>
    </>
  );
}
