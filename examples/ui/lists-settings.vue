<script setup lang="ts">
import { ref } from "vue";
import { Button, Card, CardBody, SettingRow, Switch } from "@innomart/ui-vue";

const telegram = ref(true);
</script>

<template>
  <Card>
    <CardBody>
      <SettingRow title="[[Уведомления в Telegram|Telegram notifications]]" description="[[О новых заказах|About new orders]]">
        <Switch v-model="telegram" aria-label="[[Уведомления в Telegram|Telegram notifications]]" />
      </SettingRow>
      <SettingRow title="[[Пароль|Password]]" description="[[Меняли в марте|Changed in March]]">
        <Button size="sm" variant="outline">[[Сменить|Change]]</Button>
      </SettingRow>
    </CardBody>
  </Card>
</template>
