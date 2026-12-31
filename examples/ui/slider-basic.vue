<script setup lang="ts">
import { ref } from "vue";
import { Slider } from "@innomart/ui-vue";

const price = ref([200, 700]);
</script>

<template>
  <Slider v-model="price" :min="0" :max="1000" :step="50" aria-label="[[Цена|Price]]" />
  <p>[[Цена, тыс. сум|Price, thousand UZS]]: {{ price.join(" – ") }}</p>
</template>
