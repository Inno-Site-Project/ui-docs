/** [по-русски, in English] */
export type Text = [ru: string, en: string];
export type LibId = "ui" | "corporate-ui";

export type ExampleRef = {
  id: string;
  title: Text;
  note?: Text;
  /** Высота окна примера, если внутри открываются окна и меню: сами они страницу не раздвигают. */
  height?: number;
  /** Пример во всю ширину, без полей: шапка, первый экран, подвал. */
  wide?: boolean;
};

export type ComponentPage = {
  slug: string;
  group: string;
  title: Text;
  lead: Text;
  examples: ExampleRef[];
  /** Чьи свойства показать таблицей. */
  api: string[];
  notes?: Text[];
};

export type Group = { id: string; title: Text };
