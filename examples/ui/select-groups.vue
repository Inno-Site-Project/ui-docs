<script setup lang="ts">
import { ref } from "vue";
import { Select } from "@innomart/ui-vue";

const target = ref("home");
</script>

<template>
  <Select v-model="target" aria-label="[[Куда ведёт кнопка|Button target]]">
    <optgroup label="[[Страницы|Pages]]">
      <option value="home">[[Главная|Home]]</option>
      <option value="about">[[О компании|About]]</option>
    </optgroup>
    <optgroup label="[[Связь|Contact]]">
      <option value="phone">[[Телефон|Phone]]</option>
      <option value="telegram">Telegram</option>
    </optgroup>
  </Select>
</template>
