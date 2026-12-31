<script setup lang="ts">
import { Button, Popover, PopoverContent, PopoverTrigger, Tooltip } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Popover>
    <PopoverTrigger as-child><Button variant="outline">[[Часы работы|Opening hours]]</Button></PopoverTrigger>
    <PopoverContent align="start">[[Каждый день с 9:00 до 18:00.|Every day from 9:00 to 18:00.]]</PopoverContent>
  </Popover>
  <Tooltip content="[[Ответим за час|We reply within an hour]]" side="right">
    <Button variant="soft">[[Наведите|Hover me]]</Button>
  </Tooltip>
</template>
