<script setup lang="ts">
import { MediaCard, NewsCard } from "@innomart/ui-vue";
</script>

<template>
  <MediaCard href="#office" image="/office.webp" title="[[Новый офис|New office]]" description="[[Переехали ближе к метро.|We moved closer to the metro.]]" />
  <NewsCard href="#news" image="/work.webp" date="[[12 декабря 2026|December 12, 2026]]" title="[[Работаем без выходных|Open every day]]" excerpt="[[Теперь и в воскресенье с 10:00.|Now on Sundays too, from 10:00.]]" />
</template>
