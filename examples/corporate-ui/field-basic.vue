<script setup lang="ts">
import { ref } from "vue";
import { Field, Input, Select, Textarea } from "@innomart/corporate-ui-vue";

const name = ref("");
const phone = ref("+998 90");
const city = ref("tashkent");
const cities = [
  { value: "tashkent", label: "[[Ташкент|Tashkent]]" },
  { value: "samarkand", label: "[[Самарканд|Samarkand]]" },
];
</script>

<template>
  <Field label="[[Имя|Name]]" hint="[[Как к вам обращаться|What should we call you]]"><Input v-model="name" autocomplete="name" /></Field>
  <Field label="[[Телефон|Phone]]" error="[[Проверьте номер|Check the number]]"><Input v-model="phone" type="tel" /></Field>
  <Field label="[[Город|City]]"><Select v-model="city" :options="cities" /></Field>
  <Field label="[[Комментарий|Comment]]" optional><Textarea /></Field>
</template>
