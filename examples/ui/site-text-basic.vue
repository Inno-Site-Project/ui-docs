<script setup lang="ts">
import { CheckList, FileLink, Quote, StatTile } from "@innomart/ui-vue";
import { Truck } from "@lucide/vue";
</script>

<template>
  <StatTile :icon="Truck" value="1 200+" label="[[заказов в месяц|orders a month]]" />
  <Quote author="[[Основатель|Founder]]">[[Делаем просто и вовремя.|Simple and on time.]]</Quote>
  <CheckList :items="['[[Гарантия три года|Three-year warranty]]', '[[Оплата после монтажа|Pay after installation]]']" />
  <FileLink name="[[Прайс.pdf|Price list.pdf]]" href="#price" :size="482000" />
</template>
