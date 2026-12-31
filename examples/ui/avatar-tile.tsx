import { Store } from "lucide-react";
import { Tile, Two } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-4">
      <Two lead={<Tile name={t("Кофейня", "Coffee")} />} title={t("Кофейня", "Coffee shop")} sub="cafe.on-inno.site" />
      <Two lead={<Tile icon={<Store />} />} title={t("Магазин", "Shop")} sub={t("48 товаров", "48 products")} />
    </div>
  );
}
