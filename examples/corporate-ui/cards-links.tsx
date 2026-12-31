import { LinkCard, LinkCards } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <LinkCards columns={2}>
      <LinkCard href="#contract" image={asset("hero.webp")} label={t("Услуга", "Service")} title={t("Обслуживание по договору", "Maintenance contract")} />
      <LinkCard href="#guide" image={asset("office.webp")} label={t("Статья", "Article")} title={t("Как выбрать оборудование", "How to choose equipment")} />
      <LinkCard href="#project" label={t("Проект", "Project")} title={t("Офис на 200 мест", "An office for 200 people")} />
      <LinkCard href="#job" label={t("Вакансия", "Job")} title={t("Инженер сервиса", "Service engineer")} />
    </LinkCards>
  );
}
