import * as React from "react";
import { Field, Select } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [city, setCity] = React.useState("tashkent");
  return (
    <Field label={t("Город", "City")} className="max-w-md">
      <Select value={city} onValueChange={setCity} aria-label={t("Город", "City")}>
        <option value="tashkent">{t("Ташкент", "Tashkent")}</option>
        <option value="samarkand">{t("Самарканд", "Samarkand")}</option>
        <option value="bukhara">{t("Бухара", "Bukhara")}</option>
        <option value="nukus" disabled>{t("Нукус, скоро", "Nukus, soon")}</option>
      </Select>
    </Field>
  );
}
