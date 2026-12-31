struct Example: View {
    @State private var open = false

    var body: some View {
        CorpButton("[[Контакты|Contacts]]", variant: .outline) { open = true }
            .corpSheet(isPresented: $open, title: "[[Контакты|Contacts]]") {
                CorpParagraph("[[Ташкент, улица Примерная, 1. Каждый день с 9:00 до 18:00.|1 Sample street, Tashkent. Every day from 9:00 to 18:00.]]")
            }
    }
}
