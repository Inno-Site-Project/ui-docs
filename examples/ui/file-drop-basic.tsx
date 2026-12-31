import * as React from "react";
import { FileDrop } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [names, setNames] = React.useState<string[]>([]);
  return (
    <div className="grid max-w-md gap-3">
      <FileDrop
        multiple
        accept="image/*,.pdf"
        maxSize={5 * 1024 * 1024}
        hint={t("Фото или PDF до 5 МБ", "Images or PDF up to 5 MB")}
        onFiles={(files) => setNames(files.map((f) => f.name))}
      />
      {names.length > 0 && <p className="text-sm">{names.join(", ")}</p>}
    </div>
  );
}
