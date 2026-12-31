import { Field, Input, Textarea } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid max-w-md gap-5">
      <Field label={t("Название", "Name")} hint={t("Видно клиентам", "Visible to customers")}>
        <Input placeholder={t("Кофейня на углу", "Corner coffee shop")} />
      </Field>
      <Field label="E-mail" error={t("Проверьте адрес", "Check the address")}>
        <Input defaultValue="info@" aria-invalid />
      </Field>
      <Field label={t("Комментарий", "Comment")} optional>
        <Textarea rows={3} />
      </Field>
    </div>
  );
}
