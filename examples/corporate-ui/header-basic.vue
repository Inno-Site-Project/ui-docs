<script setup lang="ts">
import { ref } from "vue";
import { Header, LanguagePanel, ThemeMenu, type ThemeChoice } from "@innomart/corporate-ui-vue";

const theme = ref<ThemeChoice>("light");
const nav = [
  {
    label: "[[Решения|Solutions]]",
    description: "[[Что мы делаем для бизнеса|What we do for business]]",
    children: [
      { label: "[[Оборудование|Equipment]]", href: "#equipment", description: "[[Поставка и установка|Supply and installation]]" },
      { label: "[[Сервис|Service]]", href: "#service", description: "[[Обслуживание по договору|Maintenance contracts]]" },
    ],
  },
  { label: "[[Новости|News]]", href: "#news" },
];
const languages = [
  { code: "ru", label: "Русский", href: "#ru" },
  { code: "uz", label: "Oʻzbekcha", href: "#uz" },
  { code: "en", label: "English", href: "#en" },
];
</script>

<template>
  <Header logo="[[Компания|Company]]" :nav="nav" :action="{ label: '[[Связаться|Contact us]]', href: '#form' }">
    <template #tools>
      <ThemeMenu v-model="theme" />
      <LanguagePanel value="ru" :languages="languages" />
    </template>
  </Header>
</template>
