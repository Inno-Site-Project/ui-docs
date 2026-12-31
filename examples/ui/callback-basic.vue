<script setup lang="ts">
import { CallbackForm, Card, CardBody } from "@innomart/ui-vue";

async function send(data: { name: string; phone: string }) {
  await fetch("/api/callback", { method: "POST", body: JSON.stringify(data) });
}
</script>

<template>
  <Card>
    <CardBody>
      <CallbackForm title="[[Перезвоним за час|We call back within an hour]]" @submit="send" />
    </CardBody>
  </Card>
</template>
