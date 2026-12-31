<script setup lang="ts">
import { Progress } from "@innomart/ui-vue";
</script>

<template>
  <Progress :value="40" />
  <Progress :value="85" />
  <Progress :value="97" />
  <Progress :value="60" tone="success" />
</template>
