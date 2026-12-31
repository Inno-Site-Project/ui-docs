import { Grid, PartnerLogo } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Grid columns={6}>
      <PartnerLogo name={t("Альфа", "Alpha")} href="https://example.com" />
      <PartnerLogo name={t("Восток", "Vostok")} />
      <PartnerLogo name={t("Меридиан", "Meridian")} />
      <PartnerLogo name={t("Север", "Sever")} />
    </Grid>
  );
}
