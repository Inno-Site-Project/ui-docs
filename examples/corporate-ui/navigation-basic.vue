<script setup lang="ts">
import { ref } from "vue";
import { Breadcrumbs, Pagination } from "@innomart/corporate-ui-vue";

const page = ref(4);
const path = [
  { label: "[[Главная|Home]]", href: "#home" },
  { label: "[[Услуги|Services]]", href: "#services" },
  { label: "[[Монтаж|Installation]]" },
];
</script>

<template>
  <Breadcrumbs :items="path" />
  <Pagination v-model:page="page" :pages="12" />
</template>
