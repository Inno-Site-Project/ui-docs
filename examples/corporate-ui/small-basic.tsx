import { Avatar, Progress, Separator, Skeleton } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-5">
      <Avatar name={t("Мадина Юсупова", "Madina Yusupova")} />
      <Progress value={64} label={t("Готово", "Done")} />
      <Separator className="my-0" />
      <Skeleton className="h-16" />
    </div>
  );
}
