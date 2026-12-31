import { Section, SectionHeader, Container, Prose } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Section tone="surface">
      <Container>
        <SectionHeader title={t("О нас", "About us")} description={t("Жарим кофе с 2019 года", "Roasting coffee since 2019")} link={{ label: t("Подробнее", "Learn more"), href: "#about" }} />
        <Prose>
          <p>{t("Зерно привозим сами и обжариваем каждую неделю.", "We import the beans ourselves and roast every week.")}</p>
          <ul>
            <li>{t("Свежая обжарка", "Fresh roast")}</li>
            <li>{t("Доставка по городу", "City delivery")}</li>
          </ul>
        </Prose>
      </Container>
    </Section>
  );
}
