struct Example: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            InnoFlow {
                CorpBadge("[[Обычная|Neutral]]")
                CorpBadge("[[Новое|New]]", tone: .brand)
                CorpBadge("[[Акция|Offer]]", tone: .soft)
                CorpBadge("[[Проект|Project]]", tone: .dark)
                CorpBadge("[[В наличии|In stock]]", tone: .success)
                CorpBadge("[[Мало|Running low]]", tone: .warning)
                CorpBadge("[[Нет|Sold out]]", tone: .danger)
                CorpBadge("[[Под заказ|On order]]", tone: .info)
            }
            CorpNote("[[Склад закрыт 1 и 2 января.|The warehouse is closed on January 1 and 2.]]", title: "[[Обратите внимание|Please note]]")
            CorpNote("[[Заявка принята.|Your request is accepted.]]", tone: .success)
        }
    }
}
