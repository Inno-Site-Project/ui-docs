import * as React from "react";
import { OtpInput } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [done, setDone] = React.useState("");
  return (
    <div className="grid gap-3">
      <OtpInput length={6} onComplete={setDone} />
      <p className="text-sm text-(--iu-muted-foreground)">{done ? `${t("Введён код", "Code entered")}: ${done}` : t("Введите код из SMS", "Enter the code from the SMS")}</p>
    </div>
  );
}
