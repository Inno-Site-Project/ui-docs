<script setup lang="ts">
import { Button, Dialog, DialogBody, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "@innomart/corporate-ui-vue";
</script>

<template>
  <Dialog>
    <DialogTrigger as-child><Button>[[Условия сервиса|Service terms]]</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader title="[[Условия сервиса|Service terms]]" description="[[Коротко о главном|The short version]]" />
      <DialogBody>[[Мастер приезжает в день обращения. Гарантия на работу три года.|A technician comes the day you call. The work is guaranteed for three years.]]</DialogBody>
      <DialogFooter>
        <DialogClose as-child><Button variant="dark">[[Понятно|Got it]]</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
