<script setup lang="ts">
import { ref } from "vue";
import { Button, Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger, Field, Input } from "@innomart/ui-vue";

const name = ref("[[Кофейня|Coffee shop]]");
</script>

<template>
  <Dialog>
    <DialogTrigger as-child><Button>[[Переименовать|Rename]]</Button></DialogTrigger>
    <DialogContent size="sm">
      <DialogHeader title="[[Название сайта|Site name]]" description="[[Адрес сайта не изменится|The site address stays the same]]" />
      <DialogBody>
        <Field label="[[Название|Name]]"><Input v-model="name" /></Field>
      </DialogBody>
      <DialogFooter>
        <DialogClose as-child><Button variant="outline">[[Отмена|Cancel]]</Button></DialogClose>
        <DialogClose as-child><Button>[[Сохранить|Save]]</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
