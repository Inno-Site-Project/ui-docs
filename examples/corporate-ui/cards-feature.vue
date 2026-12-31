<script setup lang="ts">
import { FeatureCard, Grid } from "@innomart/corporate-ui-vue";
import { Cpu, Headset } from "@lucide/vue";
</script>

<template>
  <Grid :columns="2">
    <FeatureCard
      :icon="Cpu"
      title="[[Подбор техники|Choosing equipment]]"
      text="[[Предлагаем два или три варианта с ценой.|We offer two or three options with prices.]]"
      details="[[Выезжаем на объект, снимаем размеры и считаем нагрузку.|We visit the site, measure it and calculate the load.]]"
    />
    <FeatureCard :icon="Headset" title="[[Поддержка|Support]]" text="[[Отвечаем каждый день.|We answer every day.]]" />
  </Grid>
</template>
