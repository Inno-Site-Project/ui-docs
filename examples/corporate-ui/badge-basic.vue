<script setup lang="ts">
import { Badge, Note } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Badge>[[Обычная|Neutral]]</Badge>
  <Badge tone="brand">[[Новое|New]]</Badge>
  <Badge tone="soft">[[Акция|Offer]]</Badge>
  <Badge tone="dark">[[Проект|Project]]</Badge>
  <Badge tone="success">[[В наличии|In stock]]</Badge>
  <Badge tone="warning">[[Мало|Running low]]</Badge>
  <Badge tone="danger">[[Нет|Sold out]]</Badge>
  <Badge tone="info">[[Под заказ|On order]]</Badge>

  <Note title="[[Обратите внимание|Please note]]">[[Склад закрыт 1 и 2 января.|The warehouse is closed on January 1 and 2.]]</Note>
  <Note tone="success">[[Заявка принята.|Your request is accepted.]]</Note>
</template>
