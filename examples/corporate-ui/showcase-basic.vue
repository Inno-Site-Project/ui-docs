<script setup lang="ts">
import { Link, Showcase } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Showcase
    image="/work.webp"
    eyebrow="[[О нас|About us]]"
    title="[[Делаем сами, отвечаем сами|Our work, our responsibility]]"
    description="[[Своя бригада, свой склад и своя сервисная служба.|Our own crew, warehouse and service team.]]"
  >
    <template #action><Link href="#about">[[О компании|About the company]]</Link></template>
  </Showcase>
</template>
