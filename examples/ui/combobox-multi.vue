<script setup lang="ts">
import { ref } from "vue";
import { MultiSelect, TagsInput } from "@innomart/ui-vue";

const days = ref(["mon", "wed"]);
const tags = ref(["[[кофе|coffee]]"]);
const options = [
  { value: "mon", label: "[[Понедельник|Monday]]" },
  { value: "tue", label: "[[Вторник|Tuesday]]" },
  { value: "wed", label: "[[Среда|Wednesday]]" },
];
</script>

<template>
  <MultiSelect v-model="days" :options="options" aria-label="[[Рабочие дни|Working days]]" />
  <TagsInput v-model="tags" :max="5" placeholder="[[Метка и Enter|Type a tag, press Enter]]" />
</template>
