<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@innomart/ui-vue";

const saving = ref(false);
function save() {
  saving.value = true;
  setTimeout(() => (saving.value = false), 1500);
}
</script>

<template>
  <Button :loading="saving" @click="save">[[Сохранить|Save]]</Button>
  <Button disabled>[[Недоступна|Disabled]]</Button>
  <Button as-child variant="outline">
    <a href="#orders">[[Ссылка с видом кнопки|Link styled as a button]]</a>
  </Button>
</template>
