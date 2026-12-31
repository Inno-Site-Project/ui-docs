import { Badge, Card, CardBody, CardHeader } from "@innomart/ui";
import * as React from "react";
import { platforms, released } from "../content/platforms";
import { varPrefix } from "../content/snippets";
import { colors, shapes } from "../content/tokens";
import type { LibId } from "../content/types";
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

/** Выбор платформы над инструкцией. */
function PlatformBar({ children }: { children?: React.ReactNode }) {
  const say = useSay();
  return (
    <Card>
      <CardBody className="flex flex-wrap items-center gap-3">
        <PlatformTabs label={say(["Платформа", "Platform"])} />
        {children}
      </CardBody>
    </Card>
  );
}

const names: Record<LibId, Record<"vue" | "flutter", string>> = {
  ui: { vue: "@innomart/ui-vue", flutter: "innomart_ui" },
  "corporate-ui": { vue: "@innomart/corporate-ui-vue", flutter: "innomart_corporate_ui" },
};

function Install({ route, data }: { route: Guide; data: PageData }) {
  const say = useSay();
  const lib = libs[route.lib];
  const s = data.snippets;
  const now = usePlatform();
  const platform = platforms.find((p) => p.id === now)!;
  const version = released(now, route.lib);
  const source = (
    <a className="font-semibold underline underline-offset-4" href={platform.repo[route.lib]} target="_blank" rel="noopener">
      {say(["Исходники на GitHub", "Source on GitHub"])}
    </a>
  );
  const fonts = now === "react" || now === "vue";
  const corporate = route.lib === "corporate-ui";
  return (
    <>
      <Head title={lib.name}>
        {route.lib === "ui"
          ? say(["Единый стиль продуктов InnoMart: Inno-ID, Inno-CRM, Inno-Site. Серый фон, белые карточки со скруглением, чёрная основная кнопка и оранжевый для акцентов.", "One style for all InnoMart products: Inno-ID, Inno-CRM, Inno-Site. A grey page, rounded white cards, a black primary button and orange for accents."])
          : say(["Квадратный вид сайта innomart.uz для сайтов компаний: прямые углы, широкие кнопки со стрелкой, шапка с меню на всю ширину.", "The square look of innomart.uz for company websites: straight corners, wide buttons with an arrow and a header with a full-width menu."])}
      </Head>
      <PlatformBar>
        <Badge tone={version ? "success" : "warning"}>{version ? say([`Версия ${version}`, `Version ${version}`]) : say([`Скоро в ${platform.registry}`, `Coming to ${platform.registry}`])}</Badge>
        <span className="text-[15px]">{source}</span>
      </PlatformBar>
      {!version ? (
        <Step
          title={say(["Пакет ещё не вышел", "Not published yet"])}
          text={say([
            `Библиотека готова, но пакета ${names[route.lib][now as "vue" | "flutter"]} пока нет в ${platform.registry}, поэтому поставить его нельзя. Команда установки появится здесь после выпуска.`,
            `The library is ready, but ${names[route.lib][now as "vue" | "flutter"]} is not on ${platform.registry} yet, so it cannot be installed. The install command will appear here after the release.`,
          ])}
        />
      ) : (
        <>
          {now === "react" && (
            <Step title={say(["Поставьте пакет", "Install the package"])} text={say(["Нужен React 19.", "You need React 19."])}>
              <CodeBox code={s.npm} />
            </Step>
          )}
          {now === "vue" && (
            <Step title={say(["Поставьте пакет", "Install the package"])} text={say(["Нужен Vue 3.5 или новее.", "You need Vue 3.5 or later."])}>
              <CodeBox code={s["vue-install"]} />
            </Step>
          )}
          {fonts && (
            <Step title={say(["Подключите стили", "Add the styles"])} text={say(["Больше ничего настраивать не нужно: стили уже собраны, Tailwind не требуется.", "Nothing else to set up: the styles are already built and Tailwind is not needed."])}>
              <CodeBox code={s[now === "vue" ? "vue-css" : "css-file"]} />
              <p className="max-w-[72ch]">{say(["В проекте на Tailwind CSS 4 или с каскадными слоями возьмите вместо него styles.layer.css. Тогда ваши классы Tailwind перекрывают стили библиотеки.", "In a project with Tailwind CSS 4 or cascade layers use styles.layer.css instead. Your Tailwind classes then override the library styles."])}</p>
              <CodeBox code={s[now === "vue" ? "vue-layer" : "css-tailwind"]} />
            </Step>
          )}
          {now === "kotlin" && (
            <>
              <Step title={say(["Добавьте JitPack", "Add JitPack"])} text={say(["Библиотека ставится оттуда.", "The library is installed from it."])}>
                <CodeBox code={s["kotlin-repo"]} />
              </Step>
              <Step title={say(["Добавьте библиотеку", "Add the library"])} text={say(["Нужны Kotlin 2.4 или новее, compileSdk 37.1 или новее и плагин org.jetbrains.kotlin.plugin.compose. Работает на Android 7 и новее и на компьютере (JVM). Material не нужен.", "You need Kotlin 2.4 or later, compileSdk 37.1 or later and the org.jetbrains.kotlin.plugin.compose plugin. Runs on Android 7 and later and on desktop (JVM). Material is not required."])}>
                <CodeBox code={s["kotlin-install"]} />
                <p className="max-w-[72ch] text-muted-foreground">{say(["Установку проверили в проекте для компьютера. В проекте для Android её пока не проверяли.", "We tested the install in a desktop project. It has not been tested in an Android project yet."])}</p>
              </Step>
            </>
          )}
          {now === "swift" && (
            <Step title={say(["Добавьте пакет", "Add the package"])} text={say(["В Xcode откройте File, Add Package Dependencies и вставьте адрес https://github.com/Inno-Site-Project/ui-swift. Или впишите его в Package.swift. Нужны iOS 17 или macOS 14 и Xcode 16 или новее.", "In Xcode open File, Add Package Dependencies and paste https://github.com/Inno-Site-Project/ui-swift. Or add it to Package.swift. You need iOS 17 or macOS 14 and Xcode 16 or later."])}>
              <CodeBox code={s["swift-install"]} />
            </Step>
          )}
          {now === "flutter" && (
            <Step title={say(["Поставьте пакет", "Install the package"])} text={say(["Нужен Flutter 3.44 или новее.", "You need Flutter 3.44 or later."])}>
              <CodeBox code={s["flutter-install"]} />
            </Step>
          )}
          {fonts && (
            <Step title={say(["Подключите шрифты", "Add the fonts"])} text={say(["Шрифты в пакет не входят. Заголовки набраны Unbounded, остальное Onest. Оба бесплатные.", "Fonts are not in the package. Headings use Unbounded, everything else uses Onest. Both are free."])}>
              <CodeBox code={s.fonts} />
              {now === "react" && (
                <>
                  <p>{say(["В Next.js:", "In Next.js:"])}</p>
                  <CodeBox code={s["fonts-next"]} />
                </>
              )}
            </Step>
          )}
        </>
      )}
      <ExampleBlock lib={route.lib} example={{ id: corporate ? "first-page" : "first-screen", title: corporate ? ["Первая страница", "First page"] : ["Первый экран", "First screen"], wide: corporate }} code={data.code[corporate ? "first-page" : "first-screen"]} />
      <p className="px-2 text-[15px] text-muted-foreground">
        {now === "react"
          ? say(["Отступы и сетка в примерах заданы классами Tailwind. Без него задайте их своими стилями: компонентам он не нужен.", "Spacing and grids in the examples use Tailwind classes. Without it write them in your own CSS: the components do not need it."])
          : now === "vue"
            ? say(["Живые примеры на сайте показаны на React. В Vue компоненты выглядят так же.", "The live examples on this site run on React. The Vue components look the same."])
            : say([
                `Живые примеры на сайте показаны на React: на ${platform.name} вид тот же. Шрифты и значки уже внутри библиотеки. Обычные импорты ${{ kotlin: "Compose", swift: "SwiftUI", flutter: "Flutter" }[now]} в примерах не показаны.`,
                `The live examples on this site run on React; ${platform.name} looks the same. Fonts and icons are inside the library. The usual ${{ kotlin: "Compose", swift: "SwiftUI", flutter: "Flutter" }[now]} imports are left out of the examples.`,
              ])}
      </p>
    </>
  );
}

function Setup({ route, data }: { route: Guide; data: PageData }) {
  const say = useSay();
  const s = data.snippets;
  const now = usePlatform();
  const web = now === "react" || now === "vue";
  const theme = route.lib === "ui" ? "InnoTheme" : "CorpTheme";
  const pick = (react: string, name: string) => s[now === "react" ? react : `${now}-${name}`];
  return (
    <>
      <Head title={say(["Язык, тема, переходы", "Language, theme, navigation"])}>{say(["Всё это ставится один раз, вокруг приложения.", "You set these up once, around the app."])}</Head>
      <PlatformBar />
      <Step
        title={web ? say(["Уведомления и подсказки", "Toasts and tooltips"]) : say(["Тема и уведомления", "Theme and toasts"])}
        text={
          web
            ? route.lib === "ui"
              ? say(["Без этих обёрток уведомления не появятся, а подсказка выдаст ошибку.", "Without these wrappers toasts do not appear and tooltips throw an error."])
              : say(["Без этой обёртки уведомления не появятся. Подсказкам обёртка не нужна.", "Without this wrapper toasts do not appear. Tooltips need no wrapper."])
            : now === "swift"
              ? say([`${theme} стоит в корне приложения: он показывает окна, меню и уведомления. Внутри системного .sheet поставьте его ещё раз.`, `${theme} goes at the root of the app: it shows windows, menus and toasts. Inside a system .sheet add it once more.`])
              : say([`${theme} стоит в корне приложения, внутри него место для уведомлений.`, `${theme} goes at the root of the app, with the toast host inside.`])
        }
      >
        <CodeBox code={now === "react" ? s.providers : now === "vue" ? s["vue-providers"] : s[`${now}-toast`]} />
      </Step>
      <Step title={say(["Язык подписей", "Component language"])} text={say(["Слова внутри компонентов («Закрыть», «Поиск», месяцы) есть на русском, узбекском и английском. Без этой настройки они русские.", "Words inside components (“Close”, “Search”, month names) come in Russian, Uzbek and English. Without this setting they are Russian."])}>
        <CodeBox code={pick("locale", "locale")} />
      </Step>
      <Step title={say(["Тёмная тема", "Dark theme"])} text={web ? say(["Её включает класс dark на теге html. Выбор посетителя хранит ваше приложение.", "The dark class on the html tag turns it on. Your app stores the visitor's choice."]) : say(["Сама следует за темой устройства. Чтобы выбрать её самим, передайте mode.", "It follows the device theme by itself. Pass mode to choose it yourself."])}>
        <CodeBox code={web ? s.theme : s[`${now}-theme`]} />
      </Step>
      {now === "react" && (
        <Step title={say(["Переходы без перезагрузки", "Navigation without a reload"])} text={say(["Без настройки ссылки внутри компонентов обычные. Для Next.js есть готовая обёртка:", "By default links inside components are plain. Next.js has a ready wrapper:"])}>
          <CodeBox code={s["link-next"]} />
          <p>{say(["Другому роутеру передайте свою ссылку. Адрес придёт в href.", "For another router pass your own link. The address arrives in href."])}</p>
          <CodeBox code={s["link-other"]} />
        </Step>
      )}
      {now === "vue" && (
        <Step title={say(["Переходы без перезагрузки", "Navigation without a reload"])} text={say(["Без настройки ссылки внутри компонентов обычные. Передайте RouterLink: адрес придёт в to. Для Link из Inertia добавьте prop=\"href\".", "By default links inside components are plain. Pass RouterLink: the address arrives in to. For the Inertia Link add prop=\"href\"."])}>
          <CodeBox code={s["vue-link"]} />
        </Step>
      )}
      <Step
        title={say(["Свой цвет", "Your own colour"])}
        text={
          web
            ? say(["Переопределите переменные после стилей библиотеки. Отдельному компоненту передайте класс или style. Короткие классы внутри библиотеки меняются между версиями, не пишите по ним селекторы.", "Override the variables after the library styles. For a single component pass a class or style. The short classes inside the library change between versions, so do not write selectors for them."])
            : say(["Измените нужные цвета темы, остальные останутся прежними.", "Change the theme colours you need, the rest stay the same."])
        }
      >
        <CodeBox code={web ? s.brand : s[`${now}-brand`]} />
      </Step>
    </>
  );
}

function Tokens({ route, data }: { route: Guide; data: PageData }) {
  const say = useSay();
  const { light, dark } = data.tokens!;
  const now = usePlatform();
  const web = now === "react" || now === "vue";
  // --iu-brand-soft в вебе это brandSoft на остальных платформах.
  const colorName = (name: string) => (web ? `${varPrefix[route.lib]}${name}` : name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()));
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
        {web
          ? say(["Все значения лежат в переменных CSS. Компоненты берут цвета только оттуда, поэтому тему меняют в одном месте.", "All values are CSS variables. Components take colours only from them, so a theme changes in one place."])
          : say(["Все цвета лежат в теме. Компоненты берут их только оттуда, поэтому меняют их в одном месте.", "All colours live in the theme. Components take them only from there, so you change them in one place."])}
      </Head>
      <PlatformBar />
      {!web && (
        <Step title={say(["Цвет в своём компоненте", "A colour in your own component"])}>
          <CodeBox code={data.snippets[`${now}-color`]} />
        </Step>
      )}
      {colors[route.lib].map((g) => (
        <Card key={g.title[0]}>
          <CardHeader title={say(g.title)} />
          <CardBody>
            <div className="divide-y divide-border">
              {g.rows.map(([name, about]) => (
                <div key={name} className="grid items-center gap-x-5 gap-y-2 py-3 first:pt-0 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
                  <span className="min-w-0">
                    <code className="block font-mono text-[14px] font-semibold">{colorName(name)}</code>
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
          {route.lib === "ui" && now === "react" && (
            <div className="grid gap-3">
              <p>{say(["Для своего заголовка возьмите titleFont:", "For your own heading use titleFont:"])}</p>
              <CodeBox code={data.snippets["title-font"]} />
            </div>
          )}
          <p className="max-w-[72ch]">
            {web
              ? say(["В Unbounded нет узбекских букв қ, ғ и ҳ. Поставьте lang=\"uz-Cyrl\" на страницу, и заголовки сами перейдут на Onest.", "Unbounded lacks the Uzbek Cyrillic letters қ, ғ and ҳ. Set lang=\"uz-Cyrl\" on the page and headings switch to Onest."])
              : say(["В Unbounded нет узбекских букв қ, ғ и ҳ. Заголовки с ними сами набираются Onest.", "Unbounded lacks the Uzbek Cyrillic letters қ, ғ and ҳ. Headings with them switch to Onest by themselves."])}
          </p>
        </CardBody>
      </Card>
    </>
  );
}
