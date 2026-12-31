import { Tabs, TabsContent, TabsList, TabsTrigger } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Tabs defaultValue="offices">
      <TabsList>
        <TabsTrigger value="offices">{t("Офисы", "Offices")}</TabsTrigger>
        <TabsTrigger value="shops">{t("Магазины", "Shops")}</TabsTrigger>
      </TabsList>
      <TabsContent value="offices">{t("Офисы от 50 до 500 мест.", "Offices for 50 to 500 people.")}</TabsContent>
      <TabsContent value="shops">{t("Магазины и витрины.", "Shops and shop windows.")}</TabsContent>
    </Tabs>
  );
}
