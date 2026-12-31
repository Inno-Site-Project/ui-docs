<script setup lang="ts">
import { ref } from "vue";
import { SubmitButton } from "@innomart/corporate-ui-vue";

const busy = ref(false);
function send() {
  busy.value = true;
  setTimeout(() => (busy.value = false), 1500);
}
</script>

<template>
  <form @submit.prevent="send">
    <SubmitButton :busy="busy">{{ busy ? "[[Отправляем|Sending]]" : "[[Отправить|Send]]" }}</SubmitButton>
  </form>
</template>
