<script setup lang="ts">
import { Table, Td, Th } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Table>
    <thead>
      <tr><Th>[[Услуга|Service]]</Th><Th>[[Срок|Time]]</Th><Th>[[Цена|Price]]</Th></tr>
    </thead>
    <tbody>
      <tr><Td>[[Осмотр|Inspection]]</Td><Td>[[1 день|1 day]]</Td><Td>[[Бесплатно|Free]]</Td></tr>
      <tr><Td>[[Монтаж|Installation]]</Td><Td>[[3 дня|3 days]]</Td><Td>[[от 900 000 сум|from 900,000 UZS]]</Td></tr>
    </tbody>
  </Table>
</template>
