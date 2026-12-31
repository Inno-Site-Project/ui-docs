<script setup lang="ts">
// [[В App.vue всё приложение обёрнуто в ToastProvider|App.vue wraps the whole app in ToastProvider]]
import { Button, useToast } from "@innomart/ui-vue";

const toast = useToast();
const save = () => toast({ title: "[[Сохранено|Saved]]", description: "[[Изменения уже на сайте|The changes are live]]" });
const fail = () => toast({ tone: "error", title: "[[Нет связи|No connection]]", action: { label: "[[Повторить|Try again]]", onClick: save } });
</script>

<template>
  <Button @click="save">[[Сохранить|Save]]</Button>
  <Button variant="outline" @click="fail">[[Показать ошибку|Show an error]]</Button>
</template>
