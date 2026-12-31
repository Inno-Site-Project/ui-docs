<script setup lang="ts">
import { Button } from "@innomart/corporate-ui-vue";
import { Download, Search } from "@lucide/vue";
</script>

<template>
  <Button size="sm">sm</Button>
  <Button size="md">md</Button>
  <Button size="lg">lg</Button>
  <Button size="icon" aria-label="[[Поиск|Search]]"><Search /></Button>
  <Button variant="dark"><Download /> [[Скачать|Download]]</Button>
  <Button as-child arrow variant="link"><a href="#more">[[Подробнее|Learn more]]</a></Button>
  <Button disabled>[[Недоступна|Disabled]]</Button>
</template>
