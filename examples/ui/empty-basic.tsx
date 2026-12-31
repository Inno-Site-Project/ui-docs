import { Button, EmptyState } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <EmptyState
      title={t("Заказов пока нет", "No orders yet")}
      description={t("Первый заказ появится здесь, как только его оформят на сайте.", "The first order shows up here as soon as someone places it.")}
      action={<Button>{t("Открыть сайт", "Open the site")}</Button>}
    />
  );
}
