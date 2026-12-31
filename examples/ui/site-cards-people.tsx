import { LogoTile, PersonCard, ReviewCard } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-3">
      <PersonCard name={t("Мадина Юсупова", "Madina Yusupova")} role={t("Управляющая", "Manager")} />
      <ReviewCard author={t("Алишер Каримов", "Alisher Karimov")} role={t("Клиент", "Customer")} rating={5}>
        {t("Заказ привезли за час.", "The order arrived within an hour.")}
      </ReviewCard>
      <LogoTile name={t("Партнёр", "Partner")} />
    </div>
  );
}
