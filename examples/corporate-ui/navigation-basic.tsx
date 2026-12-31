import * as React from "react";
import { Breadcrumbs, Pagination } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  const [page, setPage] = React.useState(4);
  return (
    <div className="grid gap-6">
      <Breadcrumbs items={[{ label: t("Главная", "Home"), href: "#home" }, { label: t("Услуги", "Services"), href: "#services" }, { label: t("Монтаж", "Installation") }]} />
      <Pagination page={page} pages={12} onPage={setPage} />
    </div>
  );
}
