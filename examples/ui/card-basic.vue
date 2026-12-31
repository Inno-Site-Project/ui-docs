<script setup lang="ts">
import { Button, Card, CardBody, CardFooter, CardHeader, Progress } from "@innomart/ui-vue";
</script>

<template>
  <Card>
    <CardHeader title="[[Место на диске|Storage]]" description="[[Фото и файлы сайта|Site photos and files]]">
      <template #action><Button size="sm" variant="outline">[[Очистить|Clean up]]</Button></template>
    </CardHeader>
    <CardBody><Progress :value="66" /></CardBody>
    <CardFooter>[[Занято 6,6 из 10 ГБ|6.6 of 10 GB used]]</CardFooter>
  </Card>
</template>
