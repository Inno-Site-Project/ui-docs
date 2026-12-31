struct Example: View {
    @State private var open = false

    var body: some View {
        InnoButton("[[Открыть заказ|Open the order]]", variant: .outline) { open = true }
            .innoSheet(isPresented: $open, title: "[[Заказ 1042|Order 1042]]", description: "[[Принят сегодня в 12:40|Received today at 12:40]]", size: .sm) {
                InnoSheetCard(title: "[[Клиент|Customer]]") {
                    InnoDescriptionList([InnoDescription("[[Имя|Name]]", "[[Алишер|Alisher]]"), InnoDescription("[[Сумма|Total]]", "120 000")])
                }
            } actions: {
                InnoButton("[[Готово|Done]]") { open = false }
            }
    }
}
