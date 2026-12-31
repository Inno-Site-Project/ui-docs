<script setup lang="ts">
import { Timeline, type TimelineItem } from "@innomart/ui-vue";
import { CreditCard, Truck } from "@lucide/vue";

const items: TimelineItem[] = [
  { title: "[[Передан курьеру|Handed to the courier]]", time: "14:10", icon: Truck, tone: "brand" },
  { title: "[[Оплачен|Paid]]", time: "12:45", description: "[[Картой, 120 000 сум|By card, 120,000 UZS]]", icon: CreditCard, tone: "success" },
  { title: "[[Заказ создан|Order created]]", time: "12:40" },
];
</script>

<template>
  <Timeline :items="items" />
</template>
