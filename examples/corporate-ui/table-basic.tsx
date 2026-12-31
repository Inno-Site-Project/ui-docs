import { Table, Td, Th } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Table>
      <thead>
        <tr>
          <Th>{t("Услуга", "Service")}</Th>
          <Th>{t("Срок", "Time")}</Th>
          <Th>{t("Цена", "Price")}</Th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <Td>{t("Осмотр", "Inspection")}</Td>
          <Td>{t("1 день", "1 day")}</Td>
          <Td>{t("Бесплатно", "Free")}</Td>
        </tr>
        <tr>
          <Td>{t("Монтаж", "Installation")}</Td>
          <Td>{t("3 дня", "3 days")}</Td>
          <Td>{t("от 900 000 сум", "from 900,000 UZS")}</Td>
        </tr>
      </tbody>
    </Table>
  );
}
