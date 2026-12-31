<script setup lang="ts">
import { Accordion, AccordionItem } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Accordion type="single" collapsible default-value="time">
    <AccordionItem value="time" title="[[Сколько занимает монтаж?|How long does installation take?]]">
      [[От трёх до десяти дней. Срок записываем в договор.|Three to ten days. The date goes into the contract.]]
    </AccordionItem>
    <AccordionItem value="regions" title="[[Работаете в регионах?|Do you work outside Tashkent?]]">
      [[Да, по всему Узбекистану.|Yes, all over Uzbekistan.]]
    </AccordionItem>
  </Accordion>
</template>
