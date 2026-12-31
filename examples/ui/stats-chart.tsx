import { BarChart, Card, CardBody, CardHeader } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Card className="max-w-lg">
      <CardHeader title={t("Заказы за неделю", "Orders this week")} />
      <CardBody>
        <BarChart
          data={[4, 8, 6, 10, 7, 12, 9]}
          labels={[t("Пн", "Mo"), t("Вт", "Tu"), t("Ср", "We"), t("Чт", "Th"), t("Пт", "Fr"), t("Сб", "Sa"), t("Вс", "Su")]}
        />
      </CardBody>
    </Card>
  );
}
