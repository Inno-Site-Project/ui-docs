import * as React from "react";
import { DatePicker, DateTimePicker, Field, TimePicker } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [day, setDay] = React.useState("2026-12-20");
  return (
    <div className="grid max-w-md gap-4">
      <Field label={t("День доставки", "Delivery day")}>
        <DatePicker value={day} onChange={setDay} min="2026-12-15" />
      </Field>
      <Field label={t("Открытие", "Opening time")}>
        <TimePicker defaultValue="09:00" step={15} />
      </Field>
      <Field label={t("Публикация", "Publish at")}>
        <DateTimePicker defaultValue="2026-12-20T09:00" />
      </Field>
    </div>
  );
}
