import { Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label={t("Действия", "Actions")}>
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>{t("Заказ 1042", "Order 1042")}</DropdownMenuLabel>
        <DropdownMenuItem icon={<Pencil />} shortcut="E">{t("Изменить", "Edit")}</DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />}>{t("Дублировать", "Duplicate")}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Trash2 />} danger>{t("Удалить", "Delete")}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
