import { AlertTriangle, Info } from "lucide-react";
import { Callout, PlanGate } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-3">
      <Callout icon={<Info />} title={t("Домен подключается", "The domain is being connected")}>{t("Обычно это занимает час.", "This usually takes an hour.")}</Callout>
      <Callout tone="warning" icon={<AlertTriangle />}>{t("Тариф заканчивается через три дня.", "Your plan ends in three days.")}</Callout>
      <Callout tone="danger">{t("Оплата не прошла.", "The payment failed.")}</Callout>
      <PlanGate plan="Business" feature={t("Свой домен", "Custom domain")} />
    </div>
  );
}
