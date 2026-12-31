import { Button, ToastProvider, useToast } from "@innomart/corporate-ui";
import { t } from "#docs";

function SendButton() {
  const toast = useToast();
  return <Button onClick={() => toast({ title: t("Заявка отправлена", "Request sent"), description: t("Скоро перезвоним", "We will call you soon") })}>{t("Отправить", "Send")}</Button>;
}

export default function Example() {
  return (
    <ToastProvider>
      <SendButton />
    </ToastProvider>
  );
}
