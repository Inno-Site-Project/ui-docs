import { Button } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid max-w-2xl gap-2 sm:grid-cols-2">
      <Button arrow>{t("Основная", "Primary")}</Button>
      <Button arrow variant="dark">{t("Тёмная", "Dark")}</Button>
      <Button arrow variant="soft">{t("Мягкая", "Soft")}</Button>
      <Button arrow variant="outline">{t("Контурная", "Outline")}</Button>
      <Button arrow variant="ghost">{t("Прозрачная", "Ghost")}</Button>
      <Button arrow variant="danger">{t("Удалить", "Delete")}</Button>
    </div>
  );
}
