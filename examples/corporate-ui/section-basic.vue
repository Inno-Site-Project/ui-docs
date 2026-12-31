<script setup lang="ts">
import { Grid, Panel, Section, SectionHeader, Text } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Section tone="surface">
    <SectionHeader title="[[Услуги|Services]]" description="[[Всё для офиса и магазина|Everything for offices and shops]]" :link="{ label: '[[Все услуги|All services]]', href: '#services' }" />
    <Grid :columns="2">
      <Panel href="#supply"><Text>[[Поставка|Supply]]</Text></Panel>
      <Panel href="#support"><Text>[[Обслуживание|Maintenance]]</Text></Panel>
    </Grid>
  </Section>
</template>
