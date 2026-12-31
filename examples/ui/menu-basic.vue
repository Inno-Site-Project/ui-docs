<script setup lang="ts">
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@innomart/ui-vue";
import { Copy, MoreHorizontal, Pencil, Trash2 } from "@lucide/vue";
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" size="icon" aria-label="[[Действия|Actions]]"><MoreHorizontal /></Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuLabel>[[Заказ 1042|Order 1042]]</DropdownMenuLabel>
      <DropdownMenuItem :icon="Pencil" shortcut="E">[[Изменить|Edit]]</DropdownMenuItem>
      <DropdownMenuItem :icon="Copy">[[Дублировать|Duplicate]]</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem :icon="Trash2" danger>[[Удалить|Delete]]</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
