import { Button, Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger, Field, Input } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{t("Переименовать", "Rename")}</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader title={t("Название сайта", "Site name")} description={t("Адрес сайта не изменится", "The site address stays the same")} />
        <DialogBody>
          <Field label={t("Название", "Name")}>
            <Input defaultValue={t("Кофейня", "Coffee shop")} />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{t("Отмена", "Cancel")}</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>{t("Сохранить", "Save")}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
