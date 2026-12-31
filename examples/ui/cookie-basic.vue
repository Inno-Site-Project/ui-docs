<script setup lang="ts">
import { ref } from "vue";
import { Button, CookieBanner } from "@innomart/ui-vue";

const open = ref(true);
</script>

<template>
  <Button variant="outline" @click="open = true">[[Показать снова|Show again]]</Button>
  <CookieBanner :open="open" policy-href="#policy" @accept="open = false" @decline="open = false" @close="open = false" />
</template>
