<script setup lang="ts">
import { ref } from "vue";
import { Calendar } from "@innomart/ui-vue";

const day = ref("2026-12-20");
</script>

<template>
  <Calendar v-model="day" />
</template>
