<script setup lang="ts">
import { Badge, Button, PageHeader } from "@innomart/ui-vue";
import { Plus } from "@lucide/vue";
</script>

<template>
  <PageHeader title="[[Сайты|Sites]]" :breadcrumbs="[{ label: '[[Компания|Company]]', href: '#company' }, { label: '[[Сайты|Sites]]' }]">
    <template #badge><Badge>3</Badge></template>
    <template #actions><Button><Plus /> [[Новый сайт|New site]]</Button></template>
  </PageHeader>
</template>
