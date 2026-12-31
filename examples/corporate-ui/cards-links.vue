<script setup lang="ts">
import { LinkCard, LinkCards } from "@innomart/corporate-ui-vue";
</script>

<template>
  <LinkCards :columns="2">
    <LinkCard href="#contract" image="/hero.webp" label="[[Услуга|Service]]" title="[[Обслуживание по договору|Maintenance contract]]" />
    <LinkCard href="#guide" image="/office.webp" label="[[Статья|Article]]" title="[[Как выбрать оборудование|How to choose equipment]]" />
    <LinkCard href="#project" label="[[Проект|Project]]" title="[[Офис на 200 мест|An office for 200 people]]" />
    <LinkCard href="#job" label="[[Вакансия|Job]]" title="[[Инженер сервиса|Service engineer]]" />
  </LinkCards>
</template>
