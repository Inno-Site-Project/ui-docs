import { Button, Card, CardBody, CardHeader, ToastProvider, TooltipProvider } from "@innomart/ui";
import { t } from "#docs";

export default function App() {
  return (
    <TooltipProvider>
      <ToastProvider>
        <Card>
          <CardHeader title={t("Заказы", "Orders")} description={t("За сегодня", "Today")} />
          <CardBody>
            <Button>{t("Создать заказ", "Create an order")}</Button>
          </CardBody>
        </Card>
      </ToastProvider>
    </TooltipProvider>
  );
}
