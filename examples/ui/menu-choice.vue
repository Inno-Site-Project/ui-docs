<script setup lang="ts">
import { ref } from "vue";
import {
  Button, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@innomart/ui-vue";

const archived = ref(false);
const sort = ref("date");
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child><Button variant="outline">[[Вид списка|List view]]</Button></DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuCheckboxItem v-model="archived">[[Показывать архив|Show archived]]</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuLabel>[[Сортировка|Sort by]]</DropdownMenuLabel>
      <DropdownMenuRadioGroup v-model="sort">
        <DropdownMenuRadioItem value="date">[[По дате|Date]]</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="total">[[По сумме|Total]]</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
