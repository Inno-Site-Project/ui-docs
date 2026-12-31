<script setup lang="ts">
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@innomart/corporate-ui-vue";
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child><Button variant="dark">[[Город|City]]</Button></DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuItem active>[[Ташкент|Tashkent]]</DropdownMenuItem>
      <DropdownMenuItem>[[Самарканд|Samarkand]]</DropdownMenuItem>
      <DropdownMenuItem disabled>[[Нукус|Nukus]]</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
