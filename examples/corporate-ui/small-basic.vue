<script setup lang="ts">
import { Avatar, Progress, Separator, Skeleton } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Avatar name="[[Мадина Юсупова|Madina Yusupova]]" />
  <Progress :value="64" label="[[Готово|Done]]" />
  <Separator />
  <Skeleton style="height: 64px" />
</template>
