import { ShareButton } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return <ShareButton title={t("Новый офис", "New office")} url="https://innomart.uz" />;
}
