<script setup lang="ts">
import { ref } from "vue";
import { Rating } from "@innomart/ui-vue";

const stars = ref(4);
</script>

<template>
  <Rating :value="5" />
  <Rating v-model="stars" />
</template>
