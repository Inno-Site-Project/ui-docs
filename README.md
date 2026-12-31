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

Каждый коммит в `main` сам обновляет сайт. Ещё он пересобирается раз в сутки: так инструкция по установке узнаёт, что пакет вышел в npm.

## Где что лежит

| Папка | Что внутри |
|---|---|
| `examples/ui`, `examples/corporate-ui` | Живые примеры. Их код и показан на сайте |
| `src/content/ui.ts`, `corporate-ui.ts` | Страницы: заголовок, описание, какие примеры и компоненты показать |
| `src/content/props.ts` | Пояснения к свойствам |
| `src/content/platforms.ts` | Платформы и их готовность |
| `src/site` | Сам сайт, собран из InnoMart UI |

Имена, типы и значения по умолчанию у свойств React берутся из исходников библиотек, руками их не пишут.

## Добавить пример

1. Файл `examples/<библиотека>/<имя>.tsx`. Текст пишется на двух языках: `t("Сохранить", "Save")`. На сайте вместо этого видна обычная строка.
2. Строка в `examples` нужной страницы в `src/content`.

## Добавить платформу

1. Пример кладут рядом с React-примером под тем же именем: `button-variants.vue`, `.kt`, `.swift`, `.dart`. Текст на двух языках: `[[Сохранить|Save]]`.
2. Свойства: `api/<библиотека>/<vue | kotlin | swift | flutter>.json`, вид `{"Button": {"props": [{"name": "variant", "type": "...", "required": false, "def": "..."}]}}`.
3. Когда библиотеку можно ставить, в `src/content/platforms.ts` меняют `status` на `ready` и добавляют инструкцию в `src/site/Guides.tsx`.

## Обновить версию библиотек

В `package.json` у `@innomart/ui` и `@innomart/corporate-ui` стоит номер коммита. Замените его, выполните `npm install` и `npm run check`: проверка назовёт новые компоненты и свойства без описания.

Лицензия MIT.
