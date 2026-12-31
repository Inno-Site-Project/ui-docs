import { StatCard, StatStrip } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <StatStrip>
      <StatCard label={t("Посещения", "Visits")} value="1 284" delta={{ value: "12%", up: true }} spark={[3, 5, 4, 8, 7, 9, 12]} />
      <StatCard label={t("Заказы", "Orders")} value="86" delta={{ value: "4%" }} />
      <StatCard label={t("Выручка, сум", "Revenue, UZS")} value={t("9,4 млн", "9.4M")} />
    </StatStrip>
  );
}
