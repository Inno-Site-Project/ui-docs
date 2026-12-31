# Документация InnoMart UI

Сайт: https://inno-site-project.github.io/ui-docs/

Примеры, код и свойства двух библиотек: [InnoMart UI](https://github.com/Inno-Site-Project/ui) и [InnoMart Corporate UI](https://github.com/Inno-Site-Project/corporate-ui). На русском и английском, со вкладками React, Vue, Kotlin, Swift и Flutter.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173/ui-docs/ru/
npm run check    # полнота описаний и типы
npm run build    # готовый сайт в папке dist
```

Каждый коммит в `main` сам обновляет сайт. Ещё он пересобирается раз в сутки: так инструкция по установке узнаёт, что пакет вышел в npm или pub.dev.

## Где что лежит

| Папка | Что внутри |
|---|---|
| `examples/ui`, `examples/corporate-ui` | Живые примеры. Их код и показан на сайте |
| `src/content/ui.ts`, `corporate-ui.ts` | Страницы: заголовок, описание, какие примеры и компоненты показать |
| `src/content/props.ts` | Пояснения к свойствам |
| `src/content/platforms.ts` | Платформы: названия, репозитории, где выходят пакеты |
| `src/site` | Сам сайт, собран из InnoMart UI |

Имена, типы и значения по умолчанию у свойств React берутся из исходников библиотек, руками их не пишут.

## Добавить пример

1. Файл `examples/<библиотека>/<имя>.tsx`. Текст пишется на двух языках: `t("Сохранить", "Save")`. На сайте вместо этого видна обычная строка.
2. Строка в `examples` нужной страницы в `src/content`.

## Остальные платформы

1. Пример кладут рядом с React-примером под тем же именем: `button-variants.vue`, `.kt`, `.swift`, `.dart`. Текст на двух языках: `[[Сохранить|Save]]`. Чего не хватает, назовёт `npm run check`.
2. Свойства собирает `node scripts/platforms.mjs <папка>`: в ней должны лежать исходники `ui-vue`, `ui-compose`, `ui-swift` и `ui-flutter`. Результат в `api/`, руками его не правят. Как имена React соотносятся с именами на платформе, описано в `src/content/native.ts`, пояснения к свойствам в `src/content/native-props.ts`.
3. Установка и настройка: `src/site/Guides.tsx` и `src/content/snippets.ts`. Вышли ли пакеты в npm и pub.dev, сайт узнаёт сам при сборке. Версии Swift и Kotlin записаны в `scripts/release.mjs`.
4. Примеры Swift при каждом изменении компилирует GitHub (`.github/workflows/swift.yml`).

## Обновить версию React-библиотек

В `package.json` у `@innomart/ui` и `@innomart/corporate-ui` стоит номер коммита. Замените его, выполните `npm install` и `npm run check`: проверка назовёт новые компоненты и свойства без описания.

Лицензия MIT.
