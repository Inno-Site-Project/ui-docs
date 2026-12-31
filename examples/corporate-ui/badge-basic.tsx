import { Badge, Note } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-2">
        <Badge>{t("Обычная", "Neutral")}</Badge>
        <Badge tone="brand">{t("Новое", "New")}</Badge>
        <Badge tone="soft">{t("Акция", "Offer")}</Badge>
        <Badge tone="dark">{t("Проект", "Project")}</Badge>
        <Badge tone="success">{t("В наличии", "In stock")}</Badge>
        <Badge tone="warning">{t("Мало", "Running low")}</Badge>
        <Badge tone="danger">{t("Нет", "Sold out")}</Badge>
        <Badge tone="info">{t("Под заказ", "On order")}</Badge>
      </div>
      <Note title={t("Обратите внимание", "Please note")}>{t("Склад закрыт 1 и 2 января.", "The warehouse is closed on January 1 and 2.")}</Note>
      <Note tone="success">{t("Заявка принята.", "Your request is accepted.")}</Note>
    </div>
  );
}
