import { Button, Cover } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Cover title={t("Соберите сайт за вечер", "Build a site in an evening")} description={t("Выберите шаблон и впишите свои тексты.", "Pick a template and add your own words.")}>
      <Button variant="dark">{t("Начать", "Get started")}</Button>
    </Cover>
  );
}
