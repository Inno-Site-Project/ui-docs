struct Example: View {
    let openPrice: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            InnoStatTile("1 200+", label: "[[заказов в месяц|orders a month]]", icon: .shoppingBag)
            InnoQuote("[[Делаем просто и вовремя.|Simple and on time.]]", author: "[[Основатель|Founder]]")
            InnoCheckList(["[[Гарантия три года|Three-year warranty]]", "[[Оплата после монтажа|Pay after installation]]"])
            InnoFileLink("[[Прайс.pdf|Price list.pdf]]", size: 482_000, action: openPrice)
        }
    }
}
