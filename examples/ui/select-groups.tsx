import { Select } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Select defaultValue="home" className="max-w-md" aria-label={t("Куда ведёт кнопка", "Button target")}>
      <optgroup label={t("Страницы", "Pages")}>
        <option value="home">{t("Главная", "Home")}</option>
        <option value="about">{t("О компании", "About")}</option>
      </optgroup>
      <optgroup label={t("Связь", "Contact")}>
        <option value="phone">{t("Телефон", "Phone")}</option>
        <option value="telegram">Telegram</option>
      </optgroup>
    </Select>
  );
}
