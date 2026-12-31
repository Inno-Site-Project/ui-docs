<script setup lang="ts">
import { ref } from "vue";
import { Field, isUzPhone, PhoneInput } from "@innomart/ui-vue";

const phone = ref("");
</script>

<template>
  <Field label="[[Телефон|Phone]]" :hint="isUzPhone(phone) ? '[[Номер полный|The number is complete]]' : '[[Девять цифр после +998|Nine digits after +998]]'">
    <PhoneInput v-model="phone" />
  </Field>
</template>
