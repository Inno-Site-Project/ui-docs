<script setup lang="ts">
import { Grid, PersonCard, QuoteCard } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Grid :columns="2">
    <PersonCard name="[[Алишер Каримов|Alisher Karimov]]" role="[[Инженер|Engineer]]" />
    <QuoteCard name="[[Мадина Юсупова|Madina Yusupova]]" role="[[Управляющая кафе|Cafe manager]]" :rating="5">[[Мастер приехал в тот же день.|The technician came the same day.]]</QuoteCard>
  </Grid>
</template>
