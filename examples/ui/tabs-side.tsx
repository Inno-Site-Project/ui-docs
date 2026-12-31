import { Bell, CreditCard, Settings } from "lucide-react";
import { Card, CardBody, SideTabsList, SideTabsTrigger, Tabs, TabsContent } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Tabs defaultValue="general" orientation="vertical" className="flex flex-col gap-3.5 lg:flex-row">
      <SideTabsList>
        <SideTabsTrigger value="general" icon={<Settings />}>{t("Общие", "General")}</SideTabsTrigger>
        <SideTabsTrigger value="billing" icon={<CreditCard />}>{t("Оплата", "Billing")}</SideTabsTrigger>
        <SideTabsTrigger value="alerts" icon={<Bell />}>{t("Уведомления", "Notifications")}</SideTabsTrigger>
      </SideTabsList>
      <Card className="flex-1">
        <CardBody>
          <TabsContent value="general">{t("Название, язык и часовой пояс.", "Name, language and time zone.")}</TabsContent>
          <TabsContent value="billing">{t("Карта и счета.", "Card and invoices.")}</TabsContent>
          <TabsContent value="alerts">{t("Почта и Telegram.", "E-mail and Telegram.")}</TabsContent>
        </CardBody>
      </Card>
    </Tabs>
  );
}
