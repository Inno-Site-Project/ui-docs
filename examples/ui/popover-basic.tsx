import { Button, Popover, PopoverContent, PopoverTrigger } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">{t("Доставка", "Delivery")}</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-5 text-sm">
        {t("Привезём завтра с 9:00 до 18:00. Курьер позвонит за час.", "We deliver tomorrow from 9:00 to 18:00. The courier calls an hour before.")}
      </PopoverContent>
    </Popover>
  );
}
