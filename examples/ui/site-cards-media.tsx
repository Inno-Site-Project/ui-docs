import { MediaCard, NewsCard } from "@innomart/ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <MediaCard href="#office" image={asset("office.webp")} title={t("Новый офис", "New office")} description={t("Переехали ближе к метро.", "We moved closer to the metro.")} />
      <NewsCard href="#news" image={asset("work.webp")} date={t("12 декабря 2026", "December 12, 2026")} title={t("Работаем без выходных", "Open every day")} excerpt={t("Теперь и в воскресенье с 10:00.", "Now on Sundays too, from 10:00.")} />
    </div>
  );
}
