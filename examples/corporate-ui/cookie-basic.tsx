import * as React from "react";
import { Button, CookieNotice } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  const [open, setOpen] = React.useState(true);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>{t("Показать снова", "Show again")}</Button>
      {open && <CookieNotice onAccept={() => setOpen(false)} onDecline={() => setOpen(false)} />}
    </>
  );
}
