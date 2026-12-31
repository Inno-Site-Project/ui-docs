<script setup lang="ts">
import { Container, Prose, Section, SectionHeader } from "@innomart/ui-vue";
</script>

<template>
  <Section tone="surface">
    <Container>
      <SectionHeader title="[[О нас|About us]]" description="[[Жарим кофе с 2019 года|Roasting coffee since 2019]]" :link="{ label: '[[Подробнее|Learn more]]', href: '#about' }" />
      <Prose>
        <p>[[Зерно привозим сами и обжариваем каждую неделю.|We import the beans ourselves and roast every week.]]</p>
        <ul>
          <li>[[Свежая обжарка|Fresh roast]]</li>
          <li>[[Доставка по городу|City delivery]]</li>
        </ul>
      </Prose>
    </Container>
  </Section>
</template>
