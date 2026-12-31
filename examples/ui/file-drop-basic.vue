<script setup lang="ts">
import { ref } from "vue";
import { FileDrop } from "@innomart/ui-vue";

const files = ref<File[]>([]);
</script>

<template>
  <FileDrop multiple accept="image/*,.pdf" :max-size="5 * 1024 * 1024" hint="[[Фото или PDF до 5 МБ|Images or PDF up to 5 MB]]" @files="files = $event" />
  <p v-if="files.length">{{ files.map((f) => f.name).join(", ") }}</p>
</template>
