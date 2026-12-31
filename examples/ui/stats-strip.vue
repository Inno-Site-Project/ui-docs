<script setup lang="ts">
import { StatCard, StatStrip } from "@innomart/ui-vue";
</script>

<template>
  <StatStrip>
    <StatCard label="[[Посещения|Visits]]" value="1 284" :delta="{ value: '12%', up: true }" :spark="[3, 5, 4, 8, 7, 9, 12]" />
    <StatCard label="[[Заказы|Orders]]" value="86" :delta="{ value: '4%' }" />
    <StatCard label="[[Выручка, сум|Revenue, UZS]]" value="[[9,4 млн|9.4M]]" />
  </StatStrip>
</template>
