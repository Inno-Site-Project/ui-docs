import { Card, CardBody, Tabs, TabsContent, TabsList, TabsTrigger } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Tabs defaultValue="new" className="grid gap-3.5">
      <TabsList>
        <TabsTrigger value="new" count={3}>{t("Новые", "New")}</TabsTrigger>
        <TabsTrigger value="done" count={18}>{t("Выполненные", "Completed")}</TabsTrigger>
        <TabsTrigger value="cancelled">{t("Отменённые", "Cancelled")}</TabsTrigger>
      </TabsList>
      <Card>
        <CardBody>
          <TabsContent value="new">{t("Три заказа ждут ответа.", "Three orders need a reply.")}</TabsContent>
          <TabsContent value="done">{t("Все доставлены.", "All delivered.")}</TabsContent>
          <TabsContent value="cancelled">{t("Отмен нет.", "No cancellations.")}</TabsContent>
        </CardBody>
      </Card>
    </Tabs>
  );
}
