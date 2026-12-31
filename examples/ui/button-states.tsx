import * as React from "react";
import { Button } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [saving, setSaving] = React.useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading={saving} onClick={save}>
        {t("Сохранить", "Save")}
      </Button>
      <Button disabled>{t("Недоступна", "Disabled")}</Button>
      <Button asChild variant="outline">
        <a href="#orders">{t("Ссылка с видом кнопки", "Link styled as a button")}</a>
      </Button>
    </div>
  );
}
