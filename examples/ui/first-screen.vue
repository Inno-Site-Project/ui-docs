<script setup lang="ts">
import "@innomart/ui-vue/styles.css";
import { Button, Card, CardBody, CardHeader, ToastProvider } from "@innomart/ui-vue";
</script>

<template>
  <ToastProvider>
    <Card>
      <CardHeader title="[[Заказы|Orders]]" description="[[За сегодня|Today]]" />
      <CardBody><Button>[[Создать заказ|Create an order]]</Button></CardBody>
    </Card>
  </ToastProvider>
</template>
