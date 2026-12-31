<script setup lang="ts">
import { Button, Tooltip } from "@innomart/ui-vue";
import { Archive } from "@lucide/vue";
</script>

<template>
  <Tooltip content="[[В архив|Archive]]" side="right">
    <Button variant="outline" size="icon" aria-label="[[В архив|Archive]]"><Archive /></Button>
  </Tooltip>
</template>
