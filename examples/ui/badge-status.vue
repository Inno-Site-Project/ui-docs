<script setup lang="ts">
import { LiveStatus, StatusDot } from "@innomart/ui-vue";
</script>

<template>
  <LiveStatus on>[[На связи|Online]]</LiveStatus>
  <LiveStatus>[[Не в сети|Offline]]</LiveStatus>
  <span><StatusDot status="online" /> [[Сервер работает|The server is up]]</span>
  <span><StatusDot status="degraded" /> [[Отвечает медленно|Responding slowly]]</span>
</template>
