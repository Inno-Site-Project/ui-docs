<script setup lang="ts">
import { Grid, PartnerLogo } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Grid :columns="6">
    <PartnerLogo name="[[Альфа|Alpha]]" href="https://example.com" />
    <PartnerLogo name="[[Восток|Vostok]]" />
    <PartnerLogo name="[[Меридиан|Meridian]]" />
    <PartnerLogo name="[[Север|Sever]]" />
  </Grid>
</template>
