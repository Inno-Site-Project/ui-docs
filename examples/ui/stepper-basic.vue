<script setup lang="ts">
import { Stepper } from "@innomart/ui-vue";

const steps = ["[[Компания|Company]]", "[[Логотип|Logo]]", "[[Сотрудники|Team]]", "[[Готово|Done]]"];
</script>

<template>
  <Stepper :steps="steps" :current="1" />
</template>
