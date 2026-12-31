<script setup lang="ts">
import { Button, EmptyState } from "@innomart/ui-vue";
</script>

<template>
  <EmptyState title="[[Заказов пока нет|No orders yet]]" description="[[Первый заказ появится здесь, как только его оформят на сайте.|The first order shows up here as soon as someone places it.]]">
    <template #action><Button>[[Открыть сайт|Open the site]]</Button></template>
  </EmptyState>
</template>
