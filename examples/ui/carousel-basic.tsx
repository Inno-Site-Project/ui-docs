import { Carousel } from "@innomart/ui";
import { asset, t } from "#docs";

export default function Example() {
  return (
    <Carousel label={t("Фото офиса", "Office photos")} interval={6000}>
      <img src={asset("office.webp")} alt={t("Офис", "Office")} className="aspect-[2/1] w-full object-cover" />
      <img src={asset("work.webp")} alt={t("Мастерская", "Workshop")} className="aspect-[2/1] w-full object-cover" />
      <img src={asset("hero.webp")} alt={t("Зал", "Hall")} className="aspect-[2/1] w-full object-cover" />
    </Carousel>
  );
}
