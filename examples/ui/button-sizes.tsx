import { Plus } from "lucide-react";
import { Button } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">sm</Button>
      <Button size="md">md</Button>
      <Button size="lg">lg</Button>
      <Button size="xl">xl</Button>
      <Button size="icon" aria-label={t("Добавить", "Add")}>
        <Plus />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label={t("Добавить", "Add")}>
        <Plus />
      </Button>
    </div>
  );
}
