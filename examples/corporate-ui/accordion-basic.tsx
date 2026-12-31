import { Accordion, AccordionItem } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="time">
      <AccordionItem value="time" title={t("Сколько занимает монтаж?", "How long does installation take?")}>
        {t("От трёх до десяти дней. Срок записываем в договор.", "Three to ten days. The date goes into the contract.")}
      </AccordionItem>
      <AccordionItem value="regions" title={t("Работаете в регионах?", "Do you work outside Tashkent?")}>
        {t("Да, по всему Узбекистану.", "Yes, all over Uzbekistan.")}
      </AccordionItem>
    </Accordion>
  );
}
