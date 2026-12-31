<script setup lang="ts">
import { ref } from "vue";
import { Card, CardBody, Tabs, TabsContent, TabsList, TabsTrigger } from "@innomart/ui-vue";

const tab = ref("new");
</script>

<template>
  <Tabs v-model="tab" style="display: grid; gap: 14px">
    <TabsList>
      <TabsTrigger value="new" :count="3">[[Новые|New]]</TabsTrigger>
      <TabsTrigger value="done" :count="18">[[Выполненные|Completed]]</TabsTrigger>
      <TabsTrigger value="cancelled">[[Отменённые|Cancelled]]</TabsTrigger>
    </TabsList>
    <Card>
      <CardBody>
        <TabsContent value="new">[[Три заказа ждут ответа.|Three orders need a reply.]]</TabsContent>
        <TabsContent value="done">[[Все доставлены.|All delivered.]]</TabsContent>
        <TabsContent value="cancelled">[[Отмен нет.|No cancellations.]]</TabsContent>
      </CardBody>
    </Card>
  </Tabs>
</template>
