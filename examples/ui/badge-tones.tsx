import { Badge } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>{t("Черновик", "Draft")}</Badge>
      <Badge tone="brand">{t("Новый", "New")}</Badge>
      <Badge tone="success" dot>{t("Опубликован", "Published")}</Badge>
      <Badge tone="warning">{t("Ждёт оплаты", "Payment due")}</Badge>
      <Badge tone="danger">{t("Отклонён", "Rejected")}</Badge>
      <Badge tone="info">{t("На проверке", "In review")}</Badge>
      <Badge tone="dark">Business</Badge>
      <Badge tone="outline">{t("Архив", "Archived")}</Badge>
    </div>
  );
}
