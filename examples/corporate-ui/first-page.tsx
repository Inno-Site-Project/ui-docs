import { Button, FeatureCard, Footer, Grid, Header, Hero, Section, SectionHeader } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Page() {
  return (
    <>
      <Header logo={t("Компания", "Company")} nav={[{ label: t("Услуги", "Services"), href: "#services" }]} action={{ label: t("Связаться", "Contact us"), href: "#contacts" }} />
      <Hero
        title={t("Оборудование и сервис", "Equipment and service")}
        description={t("Поставляем и обслуживаем", "We supply it and look after it")}
        image={asset("hero.webp")}
        actions={<Button arrow size="lg">{t("Оставить заявку", "Send a request")}</Button>}
      />
      <Section>
        <SectionHeader title={t("Возможности", "What we do")} />
        <Grid>
          <FeatureCard title={t("Монтаж", "Installation")} text={t("Привозим, собираем и проверяем.", "We deliver, assemble and test.")} />
          <FeatureCard title={t("Сервис", "Service")} text={t("Приезжаем в день обращения.", "We come the day you call.")} />
          <FeatureCard title={t("Проекты", "Projects")} text={t("Считаем и сдаём под ключ.", "From estimate to handover.")} />
        </Grid>
      </Section>
      <Footer logo={t("Компания", "Company")} note={t("© 2026 Компания", "© 2026 Company")} />
    </>
  );
}
