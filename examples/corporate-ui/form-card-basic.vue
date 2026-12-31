<script setup lang="ts">
// [[В App.vue всё приложение обёрнуто в ToastProvider|App.vue wraps the whole app in ToastProvider]]
import { Field, FormCard, Input, SubmitButton, useToast } from "@innomart/corporate-ui-vue";

const toast = useToast();
const send = () => toast({ title: "[[Заявка отправлена|Request sent]]" });
</script>

<template>
  <FormCard title="[[Оставьте заявку|Send a request]]" description="[[Перезвоним в течение часа.|We call back within an hour.]]" @submit.prevent="send">
    <Field label="[[Имя|Name]]"><Input name="name" required /></Field>
    <Field label="[[Телефон|Phone]]"><Input name="phone" type="tel" placeholder="+998" required /></Field>
    <SubmitButton>[[Отправить|Send]]</SubmitButton>
  </FormCard>
</template>
