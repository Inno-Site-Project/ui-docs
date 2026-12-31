<script setup lang="ts">
import { Card, CardBody, Skeleton, Spinner } from "@innomart/ui-vue";
</script>

<template>
  <Spinner label="[[Загружаем|Loading]]" />
  <Card>
    <CardBody style="display: grid; gap: 12px">
      <Skeleton style="height: 20px; width: 66%" />
      <Skeleton style="height: 20px" />
      <Skeleton style="height: 20px; width: 50%" />
    </CardBody>
  </Card>
</template>
