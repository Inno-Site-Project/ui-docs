import { Button, DescriptionList, Sheet, SheetBody, SheetCard, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTrigger } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{t("Открыть заказ", "Open the order")}</Button>
      </SheetTrigger>
      <SheetContent size="sm">
        <SheetHeader title={t("Заказ 1042", "Order 1042")} description={t("Принят сегодня в 12:40", "Received today at 12:40")} />
        <SheetBody plain>
          <SheetCard title={t("Клиент", "Customer")}>
            <DescriptionList items={[{ label: t("Имя", "Name"), value: t("Алишер", "Alisher") }, { label: t("Сумма", "Total"), value: "120 000" }]} />
          </SheetCard>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button>{t("Готово", "Done")}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
