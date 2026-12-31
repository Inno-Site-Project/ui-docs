import { Button, ToastProvider, useToast } from "@innomart/ui";
import { t } from "#docs";

function SaveButton() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => toast({ title: t("Сохранено", "Saved"), description: t("Изменения уже на сайте", "The changes are live") })}>
        {t("Сохранить", "Save")}
      </Button>
      <Button variant="outline" onClick={() => toast({ tone: "error", title: t("Нет связи", "No connection"), action: { label: t("Повторить", "Try again"), onClick: () => {} } })}>
        {t("Показать ошибку", "Show an error")}
      </Button>
    </div>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <SaveButton />
    </ToastProvider>
  );
}
