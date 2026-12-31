import { Bold, Italic } from "lucide-react";
import { Toggle } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex gap-1">
      <Toggle defaultPressed aria-label={t("Жирный", "Bold")}>
        <Bold />
      </Toggle>
      <Toggle aria-label={t("Курсив", "Italic")}>
        <Italic />
      </Toggle>
    </div>
  );
}
