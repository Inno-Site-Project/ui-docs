import { RadioCard, RadioGroup } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <RadioGroup defaultValue="start" className="grid gap-3 sm:grid-cols-2" aria-label={t("Тариф", "Plan")}>
      <RadioCard value="start">
        <span className="block font-semibold">Start</span>
        <span className="text-sm text-(--iu-muted-foreground)">{t("Один сайт и свой домен", "One site and your own domain")}</span>
      </RadioCard>
      <RadioCard value="business">
        <span className="block font-semibold">Business</span>
        <span className="text-sm text-(--iu-muted-foreground)">{t("Пять сайтов и магазин", "Five sites and a shop")}</span>
      </RadioCard>
    </RadioGroup>
  );
}
