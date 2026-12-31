<script setup lang="ts">
import { ref } from "vue";
import { Toggle } from "@innomart/ui-vue";
import { Bold, Italic } from "@lucide/vue";

const bold = ref(true);
const italic = ref(false);
</script>

<template>
  <Toggle v-model="bold" aria-label="[[Жирный|Bold]]"><Bold /></Toggle>
  <Toggle v-model="italic" aria-label="[[Курсив|Italic]]"><Italic /></Toggle>
</template>
