import { Trash2 } from "lucide-react";
import { Button } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>{t("Основная", "Primary")}</Button>
      <Button variant="brand">{t("Оранжевая", "Brand")}</Button>
      <Button variant="outline">{t("Вторичная", "Outline")}</Button>
      <Button variant="ghost">{t("Прозрачная", "Ghost")}</Button>
      <Button variant="soft">{t("Мягкая", "Soft")}</Button>
      <Button variant="danger">
        <Trash2 />
        {t("Удалить", "Delete")}
      </Button>
      <Button variant="link">{t("Ссылка", "Link")}</Button>
    </div>
  );
}
