import { Showcase } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <Showcase
      image={asset("work.webp")}
      eyebrow={t("О нас", "About us")}
      title={t("Делаем сами, отвечаем сами", "Our work, our responsibility")}
      description={t("Своя бригада, свой склад и своя сервисная служба.", "Our own crew, warehouse and service team.")}
      action={<a href="#about">{t("О компании", "About the company")}</a>}
    />
  );
}
