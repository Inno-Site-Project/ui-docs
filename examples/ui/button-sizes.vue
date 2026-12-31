<script setup lang="ts">
import { Button } from "@innomart/ui-vue";
import { Plus } from "@lucide/vue";
</script>

<template>
  <Button size="sm">sm</Button>
  <Button size="md">md</Button>
  <Button size="lg">lg</Button>
  <Button size="xl">xl</Button>
  <Button size="icon" aria-label="[[Добавить|Add]]"><Plus /></Button>
  <Button size="icon-sm" variant="outline" aria-label="[[Добавить|Add]]"><Plus /></Button>
</template>
