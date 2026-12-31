import * as React from "react";
import { Button, ConfirmDialog } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>{t("Удалить заказ", "Delete the order")}</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        danger
        title={t("Удалить заказ 1042?", "Delete order 1042?")}
        description={t("Вернуть его не получится.", "This cannot be undone.")}
        confirmLabel={t("Удалить", "Delete")}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}
