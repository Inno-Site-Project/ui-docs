class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const CorpAccordion(
    initial: {0},
    items: [
      CorpAccordionItem(
        title: '[[Сколько занимает монтаж?|How long does installation take?]]',
        child: CorpParagraph(
          '[[От трёх до десяти дней. Срок записываем в договор.|Three to ten days. The date goes into the contract.]]',
        ),
      ),
      CorpAccordionItem(
        title: '[[Работаете в регионах?|Do you work outside Tashkent?]]',
        child: CorpParagraph('[[Да, по всему Узбекистану.|Yes, all over Uzbekistan.]]'),
      ),
    ],
  );
}
