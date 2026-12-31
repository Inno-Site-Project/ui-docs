<script setup lang="ts">
import { LogoTile, PersonCard, ReviewCard } from "@innomart/ui-vue";
</script>

<template>
  <PersonCard name="[[Мадина Юсупова|Madina Yusupova]]" role="[[Управляющая|Manager]]" />
  <ReviewCard author="[[Алишер Каримов|Alisher Karimov]]" role="[[Клиент|Customer]]" :rating="5">[[Заказ привезли за час.|The order arrived within an hour.]]</ReviewCard>
  <LogoTile name="[[Партнёр|Partner]]" />
</template>
