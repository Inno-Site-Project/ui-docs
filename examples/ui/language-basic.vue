<script setup lang="ts">
import { ref } from "vue";
import { LanguageSwitcher } from "@innomart/ui-vue";

const lang = ref("uz");
const languages = [
  { code: "uz", name: "Oʻzbekcha" },
  { code: "ru", name: "Русский" },
  { code: "en", name: "English" },
];
</script>

<template>
  <LanguageSwitcher :current="lang" :languages="languages" @select="lang = $event" />
</template>
