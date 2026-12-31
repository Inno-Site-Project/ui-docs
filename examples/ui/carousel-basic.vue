<script setup lang="ts">
import { Carousel } from "@innomart/ui-vue";
</script>

<template>
  <Carousel label="[[Фото офиса|Office photos]]" :interval="6000">
    <img src="/office.webp" alt="[[Офис|Office]]" />
    <img src="/work.webp" alt="[[Мастерская|Workshop]]" />
    <img src="/hero.webp" alt="[[Зал|Hall]]" />
  </Carousel>
</template>
