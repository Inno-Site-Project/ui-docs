<script setup lang="ts">
import { Badge, Card, Table, Td, Th, THead, Tr } from "@innomart/ui-vue";

const orders = [
  { id: 1042, name: "[[Алишер|Alisher]]", sum: "120 000", paid: true },
  { id: 1041, name: "[[Мадина|Madina]]", sum: "86 000", paid: false },
  { id: 1040, name: "[[Тимур|Timur]]", sum: "240 000", paid: true },
];
</script>

<template>
  <Card>
    <Table>
      <THead>
        <tr><Th>[[Заказ|Order]]</Th><Th>[[Клиент|Customer]]</Th><Th>[[Сумма|Total]]</Th><Th>[[Оплата|Payment]]</Th></tr>
      </THead>
      <tbody>
        <Tr v-for="o in orders" :key="o.id">
          <Td>{{ o.id }}</Td>
          <Td>{{ o.name }}</Td>
          <Td>{{ o.sum }}</Td>
          <Td>
            <Badge v-if="o.paid" tone="success">[[Оплачен|Paid]]</Badge>
            <Badge v-else tone="warning">[[Ждёт|Waiting]]</Badge>
          </Td>
        </Tr>
      </tbody>
    </Table>
  </Card>
</template>
