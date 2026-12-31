import { Kbd, Separator } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid max-w-md gap-4 text-sm">
      <span>
        {t("Поиск", "Search")}: <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>
      </span>
      <Separator />
      <span>
        {t("Сохранить", "Save")}: <Kbd>Ctrl</Kbd> <Kbd>S</Kbd>
      </span>
    </div>
  );
}
