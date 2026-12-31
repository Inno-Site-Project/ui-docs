import { Grid, Panel, Section, SectionHeader, Text } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Section tone="surface">
      <SectionHeader title={t("Услуги", "Services")} description={t("Всё для офиса и магазина", "Everything for offices and shops")} link={{ label: t("Все услуги", "All services"), href: "#services" }} />
      <Grid columns={2}>
        <Panel href="#supply">
          <Text>{t("Поставка", "Supply")}</Text>
        </Panel>
        <Panel href="#support">
          <Text>{t("Обслуживание", "Maintenance")}</Text>
        </Panel>
      </Grid>
    </Section>
  );
}
