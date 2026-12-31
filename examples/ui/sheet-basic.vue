<script setup lang="ts">
import { Button, DescriptionList, Sheet, SheetBody, SheetCard, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTrigger } from "@innomart/ui-vue";

const client = [
  { label: "[[Имя|Name]]", value: "[[Алишер|Alisher]]" },
  { label: "[[Сумма|Total]]", value: "120 000" },
];
</script>

<template>
  <Sheet>
    <SheetTrigger as-child><Button variant="outline">[[Открыть заказ|Open the order]]</Button></SheetTrigger>
    <SheetContent size="sm">
      <SheetHeader title="[[Заказ 1042|Order 1042]]" description="[[Принят сегодня в 12:40|Received today at 12:40]]" />
      <SheetBody plain>
        <SheetCard title="[[Клиент|Customer]]"><DescriptionList :items="client" /></SheetCard>
      </SheetBody>
      <SheetFooter>
        <SheetClose as-child><Button>[[Готово|Done]]</Button></SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>
