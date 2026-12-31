import { Card, CardBody, DescriptionList } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Card className="max-w-lg">
      <CardBody>
        <DescriptionList
          items={[
            { label: t("Клиент", "Customer"), value: t("Алишер Каримов", "Alisher Karimov") },
            { label: t("Адрес", "Address"), value: t("Ташкент, улица Примерная, 1", "1 Sample street, Tashkent") },
            { label: t("Оплата", "Payment"), value: t("Картой", "By card") },
          ]}
        />
      </CardBody>
    </Card>
  );
}
