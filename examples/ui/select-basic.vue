<script setup lang="ts">
import { ref } from "vue";
import { Field, Select } from "@innomart/ui-vue";

const city = ref("tashkent");
</script>

<template>
  <Field label="[[Город|City]]">
    <Select v-model="city">
      <option value="tashkent">[[Ташкент|Tashkent]]</option>
      <option value="samarkand">[[Самарканд|Samarkand]]</option>
      <option value="bukhara">[[Бухара|Bukhara]]</option>
      <option value="nukus" disabled>[[Нукус, скоро|Nukus, soon]]</option>
    </Select>
  </Field>
</template>
