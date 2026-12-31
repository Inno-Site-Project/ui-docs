struct Example: View {
    var body: some View {
        CorpAccordion([
            CorpAccordionItem("[[Сколько занимает монтаж?|How long does installation take?]]") { CorpParagraph("[[От трёх до десяти дней. Срок записываем в договор.|Three to ten days. The date goes into the contract.]]") },
            CorpAccordionItem("[[Работаете в регионах?|Do you work outside Tashkent?]]") { CorpParagraph("[[Да, по всему Узбекистану.|Yes, all over Uzbekistan.]]") },
        ], initial: [0])
    }
}
