struct Example: View {
    var body: some View {
        InnoCard {
            InnoCardBody(top: true) {
                InnoDescriptionList([
                    InnoDescription("[[Клиент|Customer]]", "[[Алишер Каримов|Alisher Karimov]]"),
                    InnoDescription("[[Адрес|Address]]", "[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]"),
                    InnoDescription("[[Оплата|Payment]]", "[[Картой|By card]]"),
                ])
            }
        }
    }
}
