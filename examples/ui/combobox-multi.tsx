import * as React from "react";
import { MultiSelect, TagsInput } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [days, setDays] = React.useState(["mon", "wed"]);
  const [tags, setTags] = React.useState<string[]>([t("кофе", "coffee")]);
  return (
    <div className="grid max-w-md gap-4">
      <MultiSelect
        value={days}
        onChange={setDays}
        aria-label={t("Рабочие дни", "Working days")}
        options={[
          { value: "mon", label: t("Понедельник", "Monday") },
          { value: "tue", label: t("Вторник", "Tuesday") },
          { value: "wed", label: t("Среда", "Wednesday") },
        ]}
      />
      <TagsInput value={tags} onChange={setTags} max={5} placeholder={t("Метка и Enter", "Type a tag, press Enter")} />
    </div>
  );
}
