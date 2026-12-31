<script setup lang="ts">
// [[В App.vue всё приложение обёрнуто в ToastProvider|App.vue wraps the whole app in ToastProvider]]
import { Button, useToast } from "@innomart/corporate-ui-vue";

const toast = useToast();
const send = () => toast({ title: "[[Заявка отправлена|Request sent]]", description: "[[Скоро перезвоним|We will call you soon]]" });
</script>

<template>
  <Button @click="send">[[Отправить|Send]]</Button>
</template>
