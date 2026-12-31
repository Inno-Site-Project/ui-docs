<script setup lang="ts">
import { Button, Hero, HeroSlider } from "@innomart/corporate-ui-vue";
</script>

<template>
  <HeroSlider :interval="6000">
    <Hero title="[[Сервис рядом с вами|Service near you]]" image="/office.webp">
      <template #actions><Button arrow size="lg">[[Вызвать мастера|Call a technician]]</Button></template>
    </Hero>
    <Hero title="[[Делаем сами|We do it ourselves]]" image="/work.webp">
      <template #actions><Button arrow size="lg">[[О компании|About us]]</Button></template>
    </Hero>
  </HeroSlider>
</template>
