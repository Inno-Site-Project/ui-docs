<script setup lang="ts">
import { Badge } from "@innomart/ui-vue";
</script>

<template>
  <Badge>[[Черновик|Draft]]</Badge>
  <Badge tone="brand">[[Новый|New]]</Badge>
  <Badge tone="success" dot>[[Опубликован|Published]]</Badge>
  <Badge tone="warning">[[Ждёт оплаты|Payment due]]</Badge>
  <Badge tone="danger">[[Отклонён|Rejected]]</Badge>
  <Badge tone="info">[[На проверке|In review]]</Badge>
  <Badge tone="dark">Business</Badge>
  <Badge tone="outline">[[Архив|Archived]]</Badge>
</template>
