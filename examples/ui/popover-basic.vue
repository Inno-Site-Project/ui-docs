<script setup lang="ts">
import { Button, Popover, PopoverContent, PopoverTrigger } from "@innomart/ui-vue";
</script>

<template>
  <Popover>
    <PopoverTrigger as-child><Button variant="outline">[[Доставка|Delivery]]</Button></PopoverTrigger>
    <PopoverContent align="start" style="padding: 20px">
      [[Привезём завтра с 9:00 до 18:00. Курьер позвонит за час.|We deliver tomorrow from 9:00 to 18:00. The courier calls an hour before.]]
    </PopoverContent>
  </Popover>
</template>
