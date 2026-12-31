import { Badge, Card, CardBody, CardHeader } from "@innomart/ui";
import * as React from "react";
import { platforms } from "../content/platforms";
import { varPrefix } from "../content/snippets";
import { colors, shapes } from "../content/tokens";
import type { PageData } from "./App";
import { CodeBox, ExampleBlock, PlatformTabs, usePlatform } from "./Code";
import { useSay } from "./lang";
import { libs, type Route } from "./routes";

type Guide = Extract<Route, { kind: "guide" }>;

function Head({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="px-2 pt-2 pb-3">
      <h1 className="type-display text-[28px] leading-9 text-balance sm:text-[34px] sm:leading-[42px]">{title}</h1>
      {children && <p className="mt-2 max-w-[68ch] text-[17px] leading-7 text-foreground-2">{children}</p>}
    </div>
  );
}

function Step({ title, text, children }: { title: string; text?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <Card>
      <CardHeader title={title} />
      <CardBody className="grid gap-4">
        {text && <p className="max-w-[72ch]">{text}</p>}
        {children}
      </CardBody>
    </Card>
  );
}

export function GuideView({ route, data }: { route: Guide; data: PageData }) {
  if (route.slug === "tokens") return <Tokens route={route} data={data} />;
  if (route.slug === "setup") return <Setup route={route} data={data} />;
  return <Install route={route} data={data} />;
}

function Install({ route, data }: { route: Guide; data: PageData }) {
  const say = useSay();
  const lib = libs[route.lib];
  const s = data.snippets;
  const now = usePlatform();
  const platform = platforms.find((p) => p.id === now)!;
  return (
    <>
      <Head title={lib.name}>
        {route.lib === "ui"
          ? say(["Единый стиль продуктов InnoMart: Inno-ID, Inno-CRM, Inno-Site. Серый фон, белые карточки со скруглением, чёрная основная кнопка и оранжевый для акцентов.", "One style for all InnoMart products: Inno-ID, Inno-CRM, Inno-Site. A grey page, rounded white cards, a black primary button and orange for accents."])
          : say(["Квадратный вид сайта innomart.uz для сайтов компаний: прямые углы, широкие кнопки со стрелкой, шапка с меню на всю ширину.", "The square look of innomart.uz for company websites: straight corners, wide buttons with an arrow and a header with a full-width menu."])}
      </Head>
      <Card>
        <CardBody className="flex flex-wrap items-center gap-3">
          <PlatformTabs label={say(["Платформа", "Platform"])} />
          <Badge tone={platform.status === "ready" ? "success" : "warning"}>{platform.status === "ready" ? say([`Версия ${data.version}`, `Version ${data.version}`]) : say(["В работе", "In progress"])}</Badge>
        </CardBody>
      </Card>
      {now !== "react" ? (
        <Step
          title={platform.name}
          text={say([
            `${say(platform.about)}. Библиотека пишется, поставить её пока нельзя. Инструкция появится здесь после выпуска.`,
            `${say(platform.about)}. The library is being written and cannot be installed yet. Instructions will appear here after the release.`,
          ])}
        />
      ) : (
        <>
          <Step title={say(["Поставьте пакет", "Install the package"])} text={say(["Нужен React 19.", "You need React 19."])}>
            <CodeBox code={s.npm} />
          </Step>
          <Step title={say(["Подключите стили", "Add the styles"])} text={say(["Больше ничего настраивать не нужно: стили уже собраны, Tailwind не требуется.", "Nothing else to set up: the styles are already built and Tailwind is not needed."])}>
            <CodeBox code={s["css-file"]} />
            <p className="max-w-[72ch]">{say(["В проекте на Tailwind CSS 4 или с каскадными слоями возьмите вместо него styles.layer.css. Тогда классы Tailwind в className перекрывают стили библиотеки.", "In a project with Tailwind CSS 4 or cascade layers use styles.layer.css instead. Tailwind classes in className then override the library styles."])}</p>
            <CodeBox code={s["css-tailwind"]} />
          </Step>
        </>
      )}
      {now === "react" && (
        <Step title={say(["Подключите шрифты", "Add the fonts"])} text={say(["Шрифты в пакет не входят. Заголовки набраны Unbounded, остальное Onest. Оба бесплатные.", "Fonts are not in the package. Headings use Unbounded, everything else uses Onest. Both are free."])}>
          <CodeBox code={s.fonts} />
          <p>{say(["В Next.js:", "In Next.js:"])}</p>
          <CodeBox code={s["fonts-next"]} />
        </Step>
      )}
      <ExampleBlock lib={route.lib} example={{ id: route.lib === "ui" ? "first-screen" : "first-page", title: route.lib === "ui" ? ["Первый экран", "First screen"] : ["Первая страница", "First page"], wide: route.lib === "corporate-ui" }} code={data.code[route.lib === "ui" ? "first-screen" : "first-page"]} />
      {now === "react" && (
        <p className="px-2 text-[15px] text-muted-foreground">
          {say(["Отступы и сетка в примерах заданы классами Tailwind. Без него задайте их своими стилями: компонентам он не нужен.", "Spacing and grids in the examples use Tailwind classes. Without it write them in your own CSS: the components do not need it."])}
        </p>
      )}
    </>
  );
}

function Setup({ route, data }: { route: Guide; data: PageData }) {
  const say = useSay();
  const s = data.snippets;
  return (
    <>
      <Head title={say(["Язык, тема, роутер", "Language, theme, router"])}>{say(["Всё это ставится один раз, вокруг приложения.", "You set these up once, around the app."])}</Head>
      <Step title={say(["Уведомления и подсказки", "Toasts and tooltips"])} text={route.lib === "ui" ? say(["Без этих обёрток useToast молчит, а Tooltip выдаёт ошибку.", "Without these wrappers useToast stays silent and Tooltip throws an error."]) : say(["Без этой обёртки useToast ничего не покажет. Подсказкам обёртка не нужна.", "Without this wrapper useToast shows nothing. Tooltips need no wrapper."])}>
        <CodeBox code={s.providers} />
      </Step>
      <Step title={say(["Язык подписей", "Component language"])} text={say(["Слова внутри компонентов («Закрыть», «Поиск», месяцы) есть на русском, узбекском и английском. Без обёртки они русские.", "Words inside components (“Close”, “Search”, month names) come in Russian, Uzbek and English. Without the wrapper they are Russian."])}>
        <CodeBox code={s.locale} />
      </Step>
      <Step title={say(["Тёмная тема", "Dark theme"])} text={say(["Её включает класс dark на теге html. Выбор посетителя хранит ваше приложение.", "The dark class on the html tag turns it on. Your app stores the visitor's choice."])}>
        <CodeBox code={s.theme} />
      </Step>
      <Step title={say(["Переходы без перезагрузки", "Navigation without a reload"])} text={say(["Без настройки ссылки внутри компонентов обычные. Для Next.js есть готовая обёртка:", "By default links inside components are plain. Next.js has a ready wrapper:"])}>
        <CodeBox code={s["link-next"]} />
        <p>{say(["Другому роутеру передайте свою ссылку. Адрес придёт в href.", "For another router pass your own link. The address arrives in href."])}</p>
        <CodeBox code={s["link-other"]} />
      </Step>
      <Step title={say(["Свой цвет", "Your own colour"])} text={say(["Переопределите переменные после стилей библиотеки. Отдельному компоненту передайте className или style. Короткие классы внутри библиотеки меняются между версиями, не пишите по ним селекторы.", "Override the variables after the library styles. For a single component pass className or style. The short classes inside the library change between versions, so do not write selectors for them."])}>
        <CodeBox code={s.brand} />
      </Step>
    </>
  );
}

function Tokens({ route, data }: { route: Guide; data: PageData }) {
  const say = useSay();
  const { light, dark } = data.tokens!;
  const swatch = (value: string, scheme: string) => (
    <span className="flex min-w-0 items-center gap-2.5">
      <span className="size-9 shrink-0 rounded-[10px] border border-edge/40" style={{ background: value }} />
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{scheme}</span>
        <code className="block truncate font-mono text-[13px]">{value}</code>
      </span>
    </span>
  );
  return (
    <>
      <Head title={say(["Цвета и шрифты", "Colours and fonts"])}>
        {say(["Все значения лежат в переменных CSS. Компоненты берут цвета только оттуда, поэтому тему меняют в одном месте.", "All values are CSS variables. Components take colours only from them, so a theme changes in one place."])}
      </Head>
      {colors[route.lib].map((g) => (
        <Card key={g.title[0]}>
          <CardHeader title={say(g.title)} />
          <CardBody>
            <div className="divide-y divide-border">
              {g.rows.map(([name, about]) => (
                <div key={name} className="grid items-center gap-x-5 gap-y-2 py-3 first:pt-0 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
                  <span className="min-w-0">
                    <code className="block font-mono text-[14px] font-semibold">{varPrefix[route.lib]}{name}</code>
                    <span className="text-[15px] text-muted-foreground">{say(about)}</span>
                  </span>
                  {swatch(light[name], say(["Светлая", "Light"]))}
                  {swatch(dark[name], say(["Тёмная", "Dark"]))}
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      ))}
      <Card>
        <CardHeader title={say(["Скругления", "Corners"])} />
        <CardBody className="flex flex-wrap gap-6">
          {shapes[route.lib].map((r) => (
            <span key={r.size} className="grid w-28 gap-2 text-sm">
              <span className="h-20 border-t-2 border-l-2 border-brand bg-surface" style={{ borderTopLeftRadius: r.size }} />
              <span className="font-semibold">{r.size}</span>
              <span className="text-muted-foreground">{say(r.about)}</span>
            </span>
          ))}
        </CardBody>
      </Card>
      <Card>
        <CardHeader title={say(["Шрифты", "Fonts"])} />
        <CardBody className="grid gap-5">
          <div>
            <p className="text-3xl leading-10" style={{ fontFamily: "var(--font-display)", fontWeight: route.lib === "ui" ? 600 : 400, letterSpacing: "-0.02em" }}>{say(["Заголовки и суммы", "Headings and totals"])}</p>
            <p className="text-muted-foreground">{route.lib === "ui" ? "Unbounded 600" : "Unbounded 400"}</p>
          </div>
          <div>
            <p className="text-lg">{say(["Весь остальной текст, поля и кнопки", "All other text, inputs and buttons"])}</p>
            <p className="text-muted-foreground">{say(["Onest от 400 до 700", "Onest from 400 to 700"])}</p>
          </div>
          {route.lib === "ui" && (
            <div className="grid gap-3">
              <p>{say(["Для своего заголовка возьмите titleFont:", "For your own heading use titleFont:"])}</p>
              <CodeBox code={data.snippets["title-font"]} />
            </div>
          )}
          <p className="max-w-[72ch]">
            {say(["В Unbounded нет узбекских букв қ, ғ и ҳ. Поставьте lang=\"uz-Cyrl\" на страницу, и заголовки сами перейдут на Onest.", "Unbounded lacks the Uzbek Cyrillic letters қ, ғ and ҳ. Set lang=\"uz-Cyrl\" on the page and headings switch to Onest."])}
          </p>
        </CardBody>
      </Card>
    </>
  );
}
