import * as React from "react";
import { SubmitButton } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  const [busy, setBusy] = React.useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setBusy(true);
        setTimeout(() => setBusy(false), 1500);
      }}
    >
      <SubmitButton busy={busy}>{busy ? t("Отправляем", "Sending") : t("Отправить", "Send")}</SubmitButton>
    </form>
  );
}
