<script setup lang="ts">
import { Tile, Two } from "@innomart/ui-vue";
import { Store } from "@lucide/vue";
</script>

<template>
  <Two title="[[Кофейня|Coffee shop]]" sub="cafe.on-inno.site">
    <template #lead><Tile name="[[Кофейня|Coffee]]" /></template>
  </Two>
  <Two title="[[Магазин|Shop]]" sub="[[48 товаров|48 products]]">
    <template #lead><Tile :icon="Store" /></template>
  </Two>
</template>
