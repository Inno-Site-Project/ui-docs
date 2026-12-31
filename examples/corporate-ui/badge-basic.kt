@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(20.dp)) {
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            CorpBadge("[[Обычная|Neutral]]")
            CorpBadge("[[Новое|New]]", tone = CorpTone.Brand)
            CorpBadge("[[Акция|Offer]]", tone = CorpTone.Soft)
            CorpBadge("[[Проект|Project]]", tone = CorpTone.Dark)
            CorpBadge("[[В наличии|In stock]]", tone = CorpTone.Success)
            CorpBadge("[[Мало|Running low]]", tone = CorpTone.Warning)
            CorpBadge("[[Нет|Sold out]]", tone = CorpTone.Danger)
            CorpBadge("[[Под заказ|On order]]", tone = CorpTone.Info)
        }
        CorpNote("[[Склад закрыт 1 и 2 января.|The warehouse is closed on January 1 and 2.]]", title = "[[Обратите внимание|Please note]]")
        CorpNote("[[Заявка принята.|Your request is accepted.]]", tone = CorpNoteTone.Success)
    }
}
