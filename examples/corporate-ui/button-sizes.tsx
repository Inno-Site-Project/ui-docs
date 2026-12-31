import { Download, Search } from "lucide-react";
import { Button } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">sm</Button>
      <Button size="md">md</Button>
      <Button size="lg">lg</Button>
      <Button size="icon" aria-label={t("Поиск", "Search")}>
        <Search />
      </Button>
      <Button variant="dark">
        <Download />
        {t("Скачать", "Download")}
      </Button>
      <Button asChild arrow variant="link">
        <a href="#more">{t("Подробнее", "Learn more")}</a>
      </Button>
      <Button disabled>{t("Недоступна", "Disabled")}</Button>
    </div>
  );
}
