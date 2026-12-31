<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, CheckboxField } from "@innomart/ui-vue";

const receipt = ref(true);
</script>

<template>
  <CheckboxField v-model="receipt" label="[[Присылать чек|Send me a receipt]]" description="[[На почту после оплаты|By e-mail after payment]]" />
  <CheckboxField label="[[Запомнить меня|Remember me]]" />
  <CheckboxField disabled label="[[Недоступно|Disabled]]" />
  <Checkbox aria-label="[[Выбрать строку|Select the row]]" />
</template>
