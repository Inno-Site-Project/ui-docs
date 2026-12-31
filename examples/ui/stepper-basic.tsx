import { Stepper } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return <Stepper steps={[t("Компания", "Company"), t("Логотип", "Logo"), t("Сотрудники", "Team"), t("Готово", "Done")]} current={1} />;
}
