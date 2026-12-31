<script setup lang="ts">
import { Button, Sheet, SheetContent, SheetHeader, SheetTrigger } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Sheet>
    <SheetTrigger as-child><Button variant="outline">[[Контакты|Contacts]]</Button></SheetTrigger>
    <SheetContent>
      <SheetHeader title="[[Контакты|Contacts]]" />
      <p style="padding: 24px">[[Ташкент, улица Примерная, 1. Каждый день с 9:00 до 18:00.|1 Sample street, Tashkent. Every day from 9:00 to 18:00.]]</p>
    </SheetContent>
  </Sheet>
</template>
