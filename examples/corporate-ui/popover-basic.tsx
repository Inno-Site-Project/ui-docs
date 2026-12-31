import { Button, Popover, PopoverContent, PopoverTrigger, Tooltip } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">{t("Часы работы", "Opening hours")}</Button>
        </PopoverTrigger>
        <PopoverContent align="start">{t("Каждый день с 9:00 до 18:00.", "Every day from 9:00 to 18:00.")}</PopoverContent>
      </Popover>
      <Tooltip content={t("Ответим за час", "We reply within an hour")} side="right">
        <Button variant="soft">{t("Наведите", "Hover me")}</Button>
      </Tooltip>
    </div>
  );
}
