import type { LibId, Text } from "./types";

type Row = [name: string, about: Text];
export const colors: Record<LibId, { title: Text; rows: Row[] }[]> = {
  ui: [
    {
      title: ["Действие и бренд", "Action and brand"],
      rows: [
        ["primary", ["Основная кнопка, выбранная вкладка", "Primary button, selected tab"]],
        ["primary-foreground", ["Текст на ней", "Text on it"]],
        ["brand", ["Обложки, переключатели, графики", "Covers, switches, charts"]],
        ["brand-foreground", ["Текст на оранжевом", "Text on orange"]],
        ["brand-soft", ["Мягкий фон", "Soft background"]],
        ["brand-soft-foreground", ["Ссылки и текст на мягком фоне", "Links and text on the soft background"]],
      ],
    },
    {
      title: ["Поверхности", "Surfaces"],
      rows: [
        ["background", ["Страница", "Page"]],
        ["card", ["Карточка", "Card"]],
        ["surface", ["Плашка внутри карточки", "Panel inside a card"]],
        ["surface-2", ["Вторичная кнопка, метка", "Secondary button, badge"]],
        ["border", ["Линия", "Line"]],
        ["edge", ["Контур флажка", "Checkbox outline"]],
      ],
    },
    {
      title: ["Текст", "Text"],
      rows: [
        ["foreground", ["Основной", "Main"]],
        ["foreground-2", ["Второстепенный", "Secondary"]],
        ["muted-foreground", ["Подписи", "Captions"]],
      ],
    },
    {
      title: ["Состояния", "States"],
      rows: [
        ["success", ["Получилось", "Success"]],
        ["success-soft", ["Фон", "Background"]],
        ["warning", ["Внимание", "Warning"]],
        ["warning-soft", ["Фон", "Background"]],
        ["danger", ["Ошибка, удаление", "Error, delete"]],
        ["danger-soft", ["Фон", "Background"]],
        ["info", ["Пояснение", "Information"]],
        ["info-soft", ["Фон", "Background"]],
      ],
    },
  ],
  "corporate-ui": [
    {
      title: ["Бренд", "Brand"],
      rows: [
        ["brand", ["Кнопки и акценты", "Buttons and accents"]],
        ["brand-strong", ["Мелкий оранжевый текст", "Small orange text"]],
        ["brand-deep", ["Начало градиента заголовка", "Start of the title gradient"]],
        ["brand-foreground", ["Текст на оранжевом", "Text on orange"]],
      ],
    },
    {
      title: ["Поверхности", "Surfaces"],
      rows: [
        ["background", ["Страница", "Page"]],
        ["surface", ["Плашки и карточки", "Panels and cards"]],
        ["surface-2", ["Плашка при наведении", "Panel on hover"]],
        ["border", ["Линия", "Line"]],
        ["ink", ["Тёмная кнопка", "Dark button"]],
        ["footer", ["Подвал", "Footer"]],
      ],
    },
    {
      title: ["Текст", "Text"],
      rows: [
        ["foreground", ["Основной", "Main"]],
        ["muted-foreground", ["Подписи", "Captions"]],
      ],
    },
    {
      title: ["Состояния", "States"],
      rows: [
        ["success", ["Получилось", "Success"]],
        ["warning", ["Внимание", "Warning"]],
        ["danger", ["Ошибка, удаление", "Error, delete"]],
        ["info", ["Пояснение", "Information"]],
      ],
    },
  ],
};

export const shapes: Record<LibId, { size: string; about: Text }[]> = {
  ui: [
    { size: "8px", about: ["Клавиша", "Key"] },
    { size: "14px", about: ["Кнопка, пункт меню", "Button, menu item"] },
    { size: "16px", about: ["Поле, вкладка", "Input, tab"] },
    { size: "20px", about: ["Плашка внутри карточки", "Panel inside a card"] },
    { size: "28px", about: ["Карточка, окно", "Card, window"] },
  ],
  "corporate-ui": [
    { size: "0px", about: ["Почти всё", "Almost everything"] },
    { size: "8px", about: ["Поле, кнопка формы", "Input, form button"] },
    { size: "16px", about: ["Окно", "Window"] },
  ],
};
