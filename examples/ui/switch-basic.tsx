import * as React from "react";
import { Label, Switch } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [on, setOn] = React.useState(true);
  return (
    <div className="flex items-center gap-3">
      <Switch id="publish" checked={on} onCheckedChange={setOn} />
      <Label htmlFor="publish">{on ? t("Сайт виден всем", "The site is public") : t("Сайт скрыт", "The site is hidden")}</Label>
    </div>
  );
}
