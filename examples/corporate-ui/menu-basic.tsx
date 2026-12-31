import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="dark">{t("Город", "City")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem active>{t("Ташкент", "Tashkent")}</DropdownMenuItem>
        <DropdownMenuItem>{t("Самарканд", "Samarkand")}</DropdownMenuItem>
        <DropdownMenuItem disabled>{t("Нукус", "Nukus")}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
