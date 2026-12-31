import { Button, Hero, HeroSlider } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <HeroSlider interval={6000}>
      <Hero title={t("Сервис рядом с вами", "Service near you")} image={asset("office.webp")} actions={<Button arrow size="lg">{t("Вызвать мастера", "Call a technician")}</Button>} />
      <Hero title={t("Делаем сами", "We do it ourselves")} image={asset("work.webp")} actions={<Button arrow size="lg">{t("О компании", "About us")}</Button>} />
    </HeroSlider>
  );
}
