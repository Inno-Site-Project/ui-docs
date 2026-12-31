import { MoreLink } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return <MoreLink href="#news">{t("Все новости", "All news")}</MoreLink>;
}
