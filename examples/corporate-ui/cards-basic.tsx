import { Building2, ShieldCheck } from "lucide-react";
import { Card, Grid, Stat } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-4">
      <Grid columns={2}>
        <Stat icon={<Building2 />} value="1 200+" label={t("объектов сдано", "projects completed")} />
        <Stat icon={<ShieldCheck />} value={t("3 года", "3 years")} label={t("гарантия на монтаж", "installation warranty")} />
      </Grid>
      <Grid columns={2}>
        <Card href="#office" image={asset("office.webp")} title={t("Офисы", "Offices")} description={t("От 50 до 500 мест.", "From 50 to 500 seats.")} />
        <Card href="#workshop" image={asset("work.webp")} title={t("Мастерские", "Workshops")} description={t("С вентиляцией и светом.", "With ventilation and lighting.")} />
      </Grid>
    </div>
  );
}
