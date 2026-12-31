<script setup lang="ts">
import { BarChart, Card, CardBody, CardHeader } from "@innomart/ui-vue";

const days = "[[Пн Вт Ср Чт Пт Сб Вс|Mo Tu We Th Fr Sa Su]]".split(" ");
</script>

<template>
  <Card>
    <CardHeader title="[[Заказы за неделю|Orders this week]]" />
    <CardBody><BarChart :data="[4, 8, 6, 10, 7, 12, 9]" :labels="days" /></CardBody>
  </Card>
</template>
