<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@innomart/ui-vue";

const page = ref(4);
</script>

<template>
  <Pagination v-model:page="page" :total="20" />
</template>
