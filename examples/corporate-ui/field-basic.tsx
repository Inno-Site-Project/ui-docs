import { Field, Input, Select, Textarea } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid max-w-xl gap-5">
      <Field label={t("Имя", "Name")} hint={t("Как к вам обращаться", "What should we call you")}>
        <Input autoComplete="name" />
      </Field>
      <Field label={t("Телефон", "Phone")} error={t("Проверьте номер", "Check the number")}>
        <Input type="tel" defaultValue="+998 90" />
      </Field>
      <Field label={t("Город", "City")}>
        <Select
          options={[
            { value: "tashkent", label: t("Ташкент", "Tashkent") },
            { value: "samarkand", label: t("Самарканд", "Samarkand") },
          ]}
        />
      </Field>
      <Field label={t("Комментарий", "Comment")} optional>
        <Textarea />
      </Field>
    </div>
  );
}
