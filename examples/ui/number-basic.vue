<script setup lang="ts">
import { ref } from "vue";
import { NumberInput } from "@innomart/ui-vue";

const count = ref<number | null>(2);
</script>

<template>
  <NumberInput v-model="count" :min="1" :max="99" aria-label="[[Количество|Quantity]]" />
</template>
