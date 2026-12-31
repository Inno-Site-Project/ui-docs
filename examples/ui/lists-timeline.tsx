import { CreditCard, Truck } from "lucide-react";
import { Timeline } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Timeline
      className="max-w-lg"
      items={[
        { title: t("Передан курьеру", "Handed to the courier"), time: "14:10", icon: <Truck />, tone: "brand" },
        { title: t("Оплачен", "Paid"), time: "12:45", description: t("Картой, 120 000 сум", "By card, 120,000 UZS"), icon: <CreditCard />, tone: "success" },
        { title: t("Заказ создан", "Order created"), time: "12:40" },
      ]}
    />
  );
}
