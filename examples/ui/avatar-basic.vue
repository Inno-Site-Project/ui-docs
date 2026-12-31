<script setup lang="ts">
import { Avatar, AvatarGroup } from "@innomart/ui-vue";

const people = [
  { name: "[[Алишер Каримов|Alisher Karimov]]" },
  { name: "[[Мадина Юсупова|Madina Yusupova]]" },
  { name: "[[Тимур Рашидов|Timur Rashidov]]" },
  { name: "[[Нигора Азизова|Nigora Azizova]]" },
  { name: "[[Олег Ким|Oleg Kim]]" },
];
</script>

<template>
  <Avatar name="[[Алишер Каримов|Alisher Karimov]]" :size="48" />
  <Avatar name="[[Мадина|Madina]]" :size="48" square single />
  <AvatarGroup :people="people" :max="3" :size="40" />
</template>
