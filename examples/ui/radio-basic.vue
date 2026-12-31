<script setup lang="ts">
import { ref } from "vue";
import { RadioGroup, RadioItem } from "@innomart/ui-vue";

const way = ref("courier");
</script>

<template>
  <RadioGroup v-model="way" aria-label="[[Доставка|Delivery]]" style="display: grid; gap: 12px">
    <RadioItem value="courier" description="[[Завтра, 25 000 сум|Tomorrow, 25,000 UZS]]">[[Курьер|Courier]]</RadioItem>
    <RadioItem value="pickup" description="[[Сегодня, бесплатно|Today, free]]">[[Самовывоз|Pickup]]</RadioItem>
  </RadioGroup>
</template>
