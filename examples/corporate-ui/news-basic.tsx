import { News } from "@innomart/corporate-ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <News
      more={{ label: t("Все новости", "All news"), href: "#news" }}
      items={[
        { href: "#1", title: t("Открыли новый склад", "New warehouse opened"), excerpt: t("Доставляем в день заказа.", "We now deliver the same day."), image: asset("office.webp"), date: t("12 декабря 2026", "December 12, 2026") },
        { href: "#2", title: t("Работаем без выходных", "Open every day"), image: asset("work.webp"), date: t("3 декабря 2026", "December 3, 2026") },
        { href: "#3", title: t("Как подготовить офис к переезду", "Preparing an office for a move"), image: asset("hero.webp"), date: t("20 ноября 2026", "November 20, 2026") },
      ]}
    />
  );
}
