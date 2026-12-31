import { ArrowLink, SmartLink } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-3">
      <ArrowLink href="#news">{t("Все новости", "All news")}</ArrowLink>
      <SmartLink href="https://innomart.uz" external className="underline">
        {t("Сайт InnoMart в новой вкладке", "InnoMart website in a new tab")}
      </SmartLink>
    </div>
  );
}
