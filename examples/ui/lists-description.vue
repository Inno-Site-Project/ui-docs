<script setup lang="ts">
import { Card, CardBody, DescriptionList } from "@innomart/ui-vue";

const items = [
  { label: "[[Клиент|Customer]]", value: "[[Алишер Каримов|Alisher Karimov]]" },
  { label: "[[Адрес|Address]]", value: "[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]" },
  { label: "[[Оплата|Payment]]", value: "[[Картой|By card]]" },
];
</script>

<template>
  <Card>
    <CardBody><DescriptionList :items="items" /></CardBody>
  </Card>
</template>
