@Composable
fun Example() {
    InnoAccordion(
        listOf(
            InnoAccordionItem("[[Сколько идёт доставка?|How long does delivery take?]]") { InnoBody("[[По Ташкенту один день, в другие города до трёх.|One day in Tashkent, up to three days elsewhere.]]") },
            InnoAccordionItem("[[Как вернуть товар?|How do I return an item?]]") { InnoBody("[[Напишите нам в течение десяти дней.|Write to us within ten days.]]") },
        ),
        initial = setOf(0),
    )
}
