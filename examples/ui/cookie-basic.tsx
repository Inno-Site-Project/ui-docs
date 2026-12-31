import * as React from "react";
import { Button, CookieBanner } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [open, setOpen] = React.useState(true);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>{t("Показать снова", "Show again")}</Button>
      <CookieBanner open={open} onAccept={close} onDecline={close} onClose={close} policyHref="#policy" />
    </>
  );
}
