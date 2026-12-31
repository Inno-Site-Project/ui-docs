<script setup lang="ts">
import "@innomart/corporate-ui-vue/styles.css";
import { Button, FeatureCard, Footer, Grid, Header, Hero, Section, SectionHeader } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Header logo="[[Компания|Company]]" :nav="[{ label: '[[Услуги|Services]]', href: '#services' }]" :action="{ label: '[[Связаться|Contact us]]', href: '#contacts' }" />
  <Hero title="[[Оборудование и сервис|Equipment and service]]" description="[[Поставляем и обслуживаем|We supply it and look after it]]" image="/hero.webp">
    <template #actions><Button arrow size="lg">[[Оставить заявку|Send a request]]</Button></template>
  </Hero>
  <Section>
    <SectionHeader title="[[Возможности|What we do]]" />
    <Grid>
      <FeatureCard title="[[Монтаж|Installation]]" text="[[Привозим, собираем и проверяем.|We deliver, assemble and test.]]" />
      <FeatureCard title="[[Сервис|Service]]" text="[[Приезжаем в день обращения.|We come the day you call.]]" />
      <FeatureCard title="[[Проекты|Projects]]" text="[[Считаем и сдаём под ключ.|From estimate to handover.]]" />
    </Grid>
  </Section>
  <Footer logo="[[Компания|Company]]" note="[[© 2026 Компания|© 2026 Company]]" />
</template>
