import { Grid, PersonCard, QuoteCard } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Grid columns={2} className="items-start">
      <PersonCard name={t("Алишер Каримов", "Alisher Karimov")} role={t("Инженер", "Engineer")} />
      <QuoteCard name={t("Мадина Юсупова", "Madina Yusupova")} role={t("Управляющая кафе", "Cafe manager")} rating={5}>
        {t("Мастер приехал в тот же день.", "The technician came the same day.")}
      </QuoteCard>
    </Grid>
  );
}
