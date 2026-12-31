import { Accordion, AccordionItem } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="delivery">
      <AccordionItem value="delivery" title={t("Сколько идёт доставка?", "How long does delivery take?")}>
        {t("По Ташкенту один день, в другие города до трёх.", "One day in Tashkent, up to three days elsewhere.")}
      </AccordionItem>
      <AccordionItem value="refund" title={t("Как вернуть товар?", "How do I return an item?")}>
        {t("Напишите нам в течение десяти дней.", "Write to us within ten days.")}
      </AccordionItem>
    </Accordion>
  );
}
