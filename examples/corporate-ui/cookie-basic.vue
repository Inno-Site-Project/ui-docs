<script setup lang="ts">
import { ref } from "vue";
import { Button, CookieNotice } from "@innomart/corporate-ui-vue";

const open = ref(true);
</script>

<template>
  <Button variant="outline" @click="open = true">[[Показать снова|Show again]]</Button>
  <CookieNotice v-if="open" @accept="open = false" @decline="open = false" />
</template>
