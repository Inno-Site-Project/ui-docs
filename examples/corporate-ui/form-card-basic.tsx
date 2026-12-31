import { Field, FormCard, Input, SubmitButton, ToastProvider, useToast } from "@innomart/corporate-ui";
import { t } from "#docs";

function RequestForm() {
  const toast = useToast();
  return (
    <FormCard
      className="max-w-xl"
      title={t("Оставьте заявку", "Send a request")}
      description={t("Перезвоним в течение часа.", "We call back within an hour.")}
      onSubmit={(e) => {
        e.preventDefault();
        toast({ title: t("Заявка отправлена", "Request sent") });
      }}
    >
      <Field label={t("Имя", "Name")}>
        <Input name="name" required />
      </Field>
      <Field label={t("Телефон", "Phone")}>
        <Input name="phone" type="tel" placeholder="+998" required />
      </Field>
      <SubmitButton>{t("Отправить", "Send")}</SubmitButton>
    </FormCard>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <RequestForm />
    </ToastProvider>
  );
}
