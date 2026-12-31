<script setup lang="ts">
import { Badge, Card, CardHeader, CardLink, CardList, CardRow, Tile, Two } from "@innomart/ui-vue";
</script>

<template>
  <Card>
    <CardHeader title="[[Сайты|Sites]]">
      <template #action><CardLink href="#all">[[Все|All]]</CardLink></template>
    </CardHeader>
    <CardList>
      <CardRow href="#cafe">
        <Two style="flex: 1" title="[[Кофейня|Coffee shop]]" sub="cafe.on-inno.site">
          <template #lead><Tile name="[[Кофейня|Coffee]]" /></template>
        </Two>
        <Badge tone="success">[[Открыт|Live]]</Badge>
      </CardRow>
      <CardRow href="#school">
        <Two style="flex: 1" title="[[Школа танцев|Dance school]]" sub="dance.on-inno.site">
          <template #lead><Tile name="[[Школа|School]]" /></template>
        </Two>
        <Badge>[[Черновик|Draft]]</Badge>
      </CardRow>
    </CardList>
  </Card>
</template>
