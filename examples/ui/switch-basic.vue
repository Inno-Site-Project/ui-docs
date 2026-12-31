<script setup lang="ts">
import { ref } from "vue";
import { Label, Switch } from "@innomart/ui-vue";

const on = ref(true);
</script>

<template>
  <Switch id="publish" v-model="on" />
  <Label for="publish">{{ on ? "[[Сайт виден всем|The site is public]]" : "[[Сайт скрыт|The site is hidden]]" }}</Label>
</template>
