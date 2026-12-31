<script setup lang="ts">
import { ref } from "vue";
import { DatePicker, DateTimePicker, Field, TimePicker } from "@innomart/ui-vue";

const day = ref("2026-12-20");
const opens = ref("09:00");
const publish = ref("2026-12-20T09:00");
</script>

<template>
  <Field label="[[День доставки|Delivery day]]"><DatePicker v-model="day" min="2026-12-15" /></Field>
  <Field label="[[Открытие|Opening time]]"><TimePicker v-model="opens" :step="15" /></Field>
  <Field label="[[Публикация|Publish at]]"><DateTimePicker v-model="publish" /></Field>
</template>
