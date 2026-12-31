<script setup lang="ts">
import { ref } from "vue";
import { InputGroup, PasswordInput, SearchInput } from "@innomart/ui-vue";

const query = ref("");
const site = ref("cafe");
const password = ref("secret-123");
</script>

<template>
  <SearchInput v-model="query" placeholder="[[Найти заказ|Find an order]]" />
  <InputGroup v-model="site" prefix="https://" suffix=".on-inno.site" aria-label="[[Адрес сайта|Site address]]" />
  <PasswordInput v-model="password" aria-label="[[Пароль|Password]]" />
</template>
