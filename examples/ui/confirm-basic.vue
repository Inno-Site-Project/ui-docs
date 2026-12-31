<script setup lang="ts">
import { ref } from "vue";
import { Button, ConfirmDialog } from "@innomart/ui-vue";

const open = ref(false);
</script>

<template>
  <Button variant="danger" @click="open = true">[[Удалить заказ|Delete the order]]</Button>
  <ConfirmDialog
    v-model:open="open"
    danger
    title="[[Удалить заказ 1042?|Delete order 1042?]]"
    description="[[Вернуть его не получится.|This cannot be undone.]]"
    confirm-label="[[Удалить|Delete]]"
    @confirm="open = false"
  />
</template>
