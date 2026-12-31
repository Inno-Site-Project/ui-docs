import { Button, Sheet, SheetContent, SheetHeader, SheetTrigger } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{t("Контакты", "Contacts")}</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader title={t("Контакты", "Contacts")} />
        <p className="p-6 leading-[1.6]">{t("Ташкент, улица Примерная, 1. Каждый день с 9:00 до 18:00.", "1 Sample street, Tashkent. Every day from 9:00 to 18:00.")}</p>
      </SheetContent>
    </Sheet>
  );
}
