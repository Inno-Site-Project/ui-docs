<script setup lang="ts">
import { ref } from "vue";
import { Segmented } from "@innomart/ui-vue";
import { LayoutGrid, List } from "@lucide/vue";

const view = ref("grid");
const options = [
  { value: "grid", label: "[[Плитка|Grid]]", icon: LayoutGrid },
  { value: "list", label: "[[Список|List]]", icon: List },
];
</script>

<template>
  <Segmented v-model="view" :options="options" />
</template>
