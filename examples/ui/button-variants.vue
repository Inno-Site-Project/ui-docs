<script setup lang="ts">
import { Button } from "@innomart/ui-vue";
import { Trash2 } from "@lucide/vue";
</script>

<template>
  <Button>[[Основная|Primary]]</Button>
  <Button variant="brand">[[Оранжевая|Brand]]</Button>
  <Button variant="outline">[[Вторичная|Outline]]</Button>
  <Button variant="ghost">[[Прозрачная|Ghost]]</Button>
  <Button variant="soft">[[Мягкая|Soft]]</Button>
  <Button variant="danger"><Trash2 /> [[Удалить|Delete]]</Button>
  <Button variant="link">[[Ссылка|Link]]</Button>
</template>
