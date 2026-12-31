@Composable
fun Example(openPrice: () -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoStatTile("1 200+", "[[заказов в месяц|orders a month]]", icon = InnoIcons.ShoppingBag)
        InnoQuote("[[Делаем просто и вовремя.|Simple and on time.]]", author = "[[Основатель|Founder]]")
        InnoCheckList(listOf("[[Гарантия три года|Three-year warranty]]", "[[Оплата после монтажа|Pay after installation]]"))
        InnoFileLink("[[Прайс.pdf|Price list.pdf]]", size = 482_000, onClick = openPrice)
    }
}
