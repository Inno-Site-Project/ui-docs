<script setup lang="ts">
import { Callout, PlanGate } from "@innomart/ui-vue";
import { AlertTriangle, Info } from "@lucide/vue";
</script>

<template>
  <Callout :icon="Info" title="[[Домен подключается|The domain is being connected]]">[[Обычно это занимает час.|This usually takes an hour.]]</Callout>
  <Callout tone="warning" :icon="AlertTriangle">[[Тариф заканчивается через три дня.|Your plan ends in three days.]]</Callout>
  <Callout tone="danger">[[Оплата не прошла.|The payment failed.]]</Callout>
  <PlanGate plan="Business" feature="[[Свой домен|Custom domain]]" />
</template>
