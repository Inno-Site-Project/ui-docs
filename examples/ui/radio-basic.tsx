import { RadioGroup, RadioItem } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <RadioGroup defaultValue="courier" className="grid gap-3" aria-label={t("Доставка", "Delivery")}>
      <RadioItem value="courier" description={t("Завтра, 25 000 сум", "Tomorrow, 25,000 UZS")}>{t("Курьер", "Courier")}</RadioItem>
      <RadioItem value="pickup" description={t("Сегодня, бесплатно", "Today, free")}>{t("Самовывоз", "Pickup")}</RadioItem>
    </RadioGroup>
  );
}
