import { Plus } from "lucide-react";
import { Badge, Button, PageHeader } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <PageHeader
      breadcrumbs={[{ label: t("Компания", "Company"), href: "#company" }, { label: t("Сайты", "Sites") }]}
      title={t("Сайты", "Sites")}
      badge={<Badge>3</Badge>}
      actions={
        <Button>
          <Plus />
          {t("Новый сайт", "New site")}
        </Button>
      }
    />
  );
}
