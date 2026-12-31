<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, Radio, RadioGroup, Switch } from "@innomart/corporate-ui-vue";

const agree = ref(true);
const reply = ref("call");
const news = ref(true);
</script>

<template>
  <Checkbox v-model="agree">[[Согласен на обработку данных|I agree to data processing]]</Checkbox>
  <RadioGroup v-model="reply" aria-label="[[Как ответить|How to reply]]">
    <Radio value="call">[[Позвонить|Call me]]</Radio>
    <Radio value="text">[[Написать|Text me]]</Radio>
  </RadioGroup>
  <Switch v-model="news">[[Получать новости|Send me news]]</Switch>
</template>
