<script setup lang="ts">
import { ref } from "vue";
import { Combobox } from "@innomart/ui-vue";

const store = ref("");
const options = [
  { value: "t1", label: "[[Ташкент, Чиланзар|Tashkent, Chilanzar]]", hint: "T1" },
  { value: "t2", label: "[[Ташкент, Сергели|Tashkent, Sergeli]]", hint: "T2" },
  { value: "s1", label: "[[Самарканд|Samarkand]]", hint: "S1" },
  { value: "b1", label: "[[Бухара|Bukhara]]", hint: "B1", disabled: true },
];
</script>

<template>
  <Combobox v-model="store" :options="options" placeholder="[[Выберите склад|Choose a warehouse]]" />
</template>
