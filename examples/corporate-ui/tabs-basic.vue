<script setup lang="ts">
import { ref } from "vue";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@innomart/corporate-ui-vue";

const tab = ref("offices");
</script>

<template>
  <Tabs v-model="tab">
    <TabsList>
      <TabsTrigger value="offices">[[Офисы|Offices]]</TabsTrigger>
      <TabsTrigger value="shops">[[Магазины|Shops]]</TabsTrigger>
    </TabsList>
    <TabsContent value="offices">[[Офисы от 50 до 500 мест.|Offices for 50 to 500 people.]]</TabsContent>
    <TabsContent value="shops">[[Магазины и витрины.|Shops and shop windows.]]</TabsContent>
  </Tabs>
</template>
