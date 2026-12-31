<script setup lang="ts">
import { ref } from "vue";
import { Field, Input, Textarea } from "@innomart/ui-vue";

const name = ref("");
const mail = ref("info@");
</script>

<template>
  <Field label="[[Название|Name]]" hint="[[Видно клиентам|Visible to customers]]">
    <Input v-model="name" placeholder="[[Кофейня на углу|Corner coffee shop]]" />
  </Field>
  <Field label="E-mail" error="[[Проверьте адрес|Check the address]]"><Input v-model="mail" type="email" /></Field>
  <Field label="[[Комментарий|Comment]]" optional><Textarea rows="3" /></Field>
</template>
