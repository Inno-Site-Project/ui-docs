import { Button, Hero } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <Hero
      title={t("Оборудование и сервис", "Equipment and service")}
      description={t("Один договор и один менеджер.", "One contract, one manager.")}
      image={asset("hero.webp")}
      actions={
        <>
          <Button arrow size="lg">{t("Оставить заявку", "Send a request")}</Button>
          <Button arrow size="lg" variant="dark">{t("Решения", "Solutions")}</Button>
        </>
      }
    />
  );
}
