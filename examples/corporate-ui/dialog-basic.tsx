import { Button, Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{t("Условия сервиса", "Service terms")}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader title={t("Условия сервиса", "Service terms")} description={t("Коротко о главном", "The short version")} />
        <DialogBody>{t("Мастер приезжает в день обращения. Гарантия на работу три года.", "A technician comes the day you call. The work is guaranteed for three years.")}</DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="dark">{t("Понятно", "Got it")}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
