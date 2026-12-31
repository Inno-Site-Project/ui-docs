import { Badge, Card, Table, Td, Th, THead, Tr } from "@innomart/ui";
import { t } from "#docs";

const orders = [
  { id: 1042, name: t("Алишер", "Alisher"), sum: "120 000", paid: true },
  { id: 1041, name: t("Мадина", "Madina"), sum: "86 000", paid: false },
  { id: 1040, name: t("Тимур", "Timur"), sum: "240 000", paid: true },
];

export default function Example() {
  return (
    <Card>
      <Table>
        <THead>
          <tr>
            <Th>{t("Заказ", "Order")}</Th>
            <Th>{t("Клиент", "Customer")}</Th>
            <Th>{t("Сумма", "Total")}</Th>
            <Th>{t("Оплата", "Payment")}</Th>
          </tr>
        </THead>
        <tbody>
          {orders.map((o) => (
            <Tr key={o.id}>
              <Td>{o.id}</Td>
              <Td>{o.name}</Td>
              <Td className="tabular-nums">{o.sum}</Td>
              <Td>{o.paid ? <Badge tone="success">{t("Оплачен", "Paid")}</Badge> : <Badge tone="warning">{t("Ждёт", "Waiting")}</Badge>}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}
