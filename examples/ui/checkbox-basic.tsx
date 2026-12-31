import { Checkbox, CheckboxField } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-4">
      <CheckboxField defaultChecked label={t("Присылать чек", "Send me a receipt")} description={t("На почту после оплаты", "By e-mail after payment")} />
      <CheckboxField label={t("Запомнить меня", "Remember me")} />
      <CheckboxField disabled label={t("Недоступно", "Disabled")} />
      <Checkbox aria-label={t("Выбрать строку", "Select the row")} />
    </div>
  );
}
