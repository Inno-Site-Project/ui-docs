<script setup lang="ts">
import { Card, Grid, Stat } from "@innomart/corporate-ui-vue";
import { Building2, ShieldCheck } from "@lucide/vue";
</script>

<template>
  <Grid :columns="2">
    <Stat :icon="Building2" value="1 200+" label="[[объектов сдано|projects completed]]" />
    <Stat :icon="ShieldCheck" value="[[3 года|3 years]]" label="[[гарантия на монтаж|installation warranty]]" />
  </Grid>
  <Grid :columns="2">
    <Card href="#office" image="/office.webp" title="[[Офисы|Offices]]" description="[[От 50 до 500 мест.|From 50 to 500 seats.]]" />
    <Card href="#workshop" image="/work.webp" title="[[Мастерские|Workshops]]" description="[[С вентиляцией и светом.|With ventilation and lighting.]]" />
  </Grid>
</template>
