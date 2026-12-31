<script setup lang="ts">
import { ref } from "vue";
import { Card, CardBody, SideTabsList, SideTabsTrigger, Tabs, TabsContent } from "@innomart/ui-vue";
import { Bell, CreditCard, Settings } from "@lucide/vue";

const tab = ref("general");
</script>

<template>
  <Tabs v-model="tab" orientation="vertical" style="display: flex; gap: 14px">
    <SideTabsList>
      <SideTabsTrigger value="general" :icon="Settings">[[Общие|General]]</SideTabsTrigger>
      <SideTabsTrigger value="billing" :icon="CreditCard">[[Оплата|Billing]]</SideTabsTrigger>
      <SideTabsTrigger value="alerts" :icon="Bell">[[Уведомления|Notifications]]</SideTabsTrigger>
    </SideTabsList>
    <Card style="flex: 1">
      <CardBody>
        <TabsContent value="general">[[Название, язык и часовой пояс.|Name, language and time zone.]]</TabsContent>
        <TabsContent value="billing">[[Карта и счета.|Card and invoices.]]</TabsContent>
        <TabsContent value="alerts">[[Почта и Telegram.|E-mail and Telegram.]]</TabsContent>
      </CardBody>
    </Card>
  </Tabs>
</template>
