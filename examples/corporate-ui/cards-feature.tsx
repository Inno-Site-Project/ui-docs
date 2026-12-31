import { Cpu, Headset } from "lucide-react";
import { FeatureCard, Grid } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Grid columns={2}>
      <FeatureCard
        icon={<Cpu />}
        title={t("Подбор техники", "Choosing equipment")}
        text={t("Предлагаем два или три варианта с ценой.", "We offer two or three options with prices.")}
        details={t("Выезжаем на объект, снимаем размеры и считаем нагрузку.", "We visit the site, measure it and calculate the load.")}
      />
      <FeatureCard icon={<Headset />} title={t("Поддержка", "Support")} text={t("Отвечаем каждый день.", "We answer every day.")} />
    </Grid>
  );
}
