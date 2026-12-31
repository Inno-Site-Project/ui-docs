<script setup lang="ts">
import { Button, Hero } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Hero title="[[Оборудование и сервис|Equipment and service]]" description="[[Один договор и один менеджер.|One contract, one manager.]]" image="/hero.webp">
    <template #actions>
      <Button arrow size="lg">[[Оставить заявку|Send a request]]</Button>
      <Button arrow size="lg" variant="dark">[[Решения|Solutions]]</Button>
    </template>
  </Hero>
</template>
