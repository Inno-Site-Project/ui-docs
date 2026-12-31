<script setup lang="ts">
import { Accordion, AccordionItem } from "@innomart/ui-vue";
</script>

<template>
  <Accordion type="single" collapsible default-value="delivery">
    <AccordionItem value="delivery" title="[[Сколько идёт доставка?|How long does delivery take?]]">
      [[По Ташкенту один день, в другие города до трёх.|One day in Tashkent, up to three days elsewhere.]]
    </AccordionItem>
    <AccordionItem value="refund" title="[[Как вернуть товар?|How do I return an item?]]">
      [[Напишите нам в течение десяти дней.|Write to us within ten days.]]
    </AccordionItem>
  </Accordion>
</template>
