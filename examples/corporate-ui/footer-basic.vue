<script setup lang="ts">
import { Footer } from "@innomart/corporate-ui-vue";
import { Mail, MapPin, Phone } from "@lucide/vue";

const contacts = [
  { icon: Phone, label: "+998 00 000 00 00", href: "tel:+998000000000" },
  { icon: Mail, label: "info@example.com", href: "mailto:info@example.com" },
  { icon: MapPin, label: "[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]" },
];
const columns = [
  { title: "[[Решения|Solutions]]", links: [{ label: "[[Оборудование|Equipment]]", href: "#equipment" }, { label: "[[Сервис|Service]]", href: "#service" }] },
  { title: "[[Компания|Company]]", links: [{ label: "[[О нас|About us]]", href: "#about" }, { label: "[[Новости|News]]", href: "#news" }] },
];
</script>

<template>
  <Footer
    logo="[[Компания|Company]]"
    slogan="[[Оборудование и сервис для бизнеса|Equipment and service for business]]"
    :contacts="contacts"
    :columns="columns"
    note="[[© 2026 Компания|© 2026 Company]]"
    :links="[{ label: '[[Конфиденциальность|Privacy]]', href: '#privacy' }]"
  />
</template>
