<script setup lang="ts">
import { ref } from "vue";
import { OtpInput } from "@innomart/ui-vue";

const done = ref("");
</script>

<template>
  <OtpInput :length="6" @complete="done = $event" />
  <p>{{ done ? `[[Введён код|Code entered]]: ${done}` : "[[Введите код из SMS|Enter the code from the SMS]]" }}</p>
</template>
