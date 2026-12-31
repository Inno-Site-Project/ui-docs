<script setup lang="ts">
import { ref } from "vue";
import { RadioCard, RadioGroup, Two } from "@innomart/ui-vue";

const plan = ref("start");
</script>

<template>
  <RadioGroup v-model="plan" aria-label="[[Тариф|Plan]]" style="display: grid; gap: 12px">
    <RadioCard value="start"><Two title="Start" sub="[[Один сайт и свой домен|One site and your own domain]]" /></RadioCard>
    <RadioCard value="business"><Two title="Business" sub="[[Пять сайтов и магазин|Five sites and a shop]]" /></RadioCard>
  </RadioGroup>
</template>
