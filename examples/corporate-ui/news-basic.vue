<script setup lang="ts">
import { News } from "@innomart/corporate-ui-vue";

const items = [
  { href: "#1", title: "[[Открыли новый склад|New warehouse opened]]", excerpt: "[[Доставляем в день заказа.|We now deliver the same day.]]", image: "/office.webp", date: "[[12 декабря 2026|December 12, 2026]]" },
  { href: "#2", title: "[[Работаем без выходных|Open every day]]", image: "/work.webp", date: "[[3 декабря 2026|December 3, 2026]]" },
  { href: "#3", title: "[[Как подготовить офис к переезду|Preparing an office for a move]]", image: "/hero.webp", date: "[[20 ноября 2026|November 20, 2026]]" },
];
</script>

<template>
  <News :items="items" :more="{ label: '[[Все новости|All news]]', href: '#news' }" />
</template>
