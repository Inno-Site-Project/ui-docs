import * as React from "react";
import {
  Button, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [archived, setArchived] = React.useState(false);
  const [sort, setSort] = React.useState("date");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{t("Вид списка", "List view")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuCheckboxItem checked={archived} onCheckedChange={setArchived}>
          {t("Показывать архив", "Show archived")}
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t("Сортировка", "Sort by")}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="date">{t("По дате", "Date")}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="total">{t("По сумме", "Total")}</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
