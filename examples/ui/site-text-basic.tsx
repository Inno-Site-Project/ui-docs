import { Truck } from "lucide-react";
import { CheckList, FileLink, Quote, StatTile } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <StatTile icon={<Truck />} value="1 200+" label={t("заказов в месяц", "orders a month")} />
      <Quote author={t("Основатель", "Founder")}>{t("Делаем просто и вовремя.", "Simple and on time.")}</Quote>
      <CheckList items={[t("Гарантия три года", "Three-year warranty"), t("Оплата после монтажа", "Pay after installation")]} />
      <FileLink name={t("Прайс.pdf", "Price list.pdf")} href="#price" size={482000} />
    </div>
  );
}
