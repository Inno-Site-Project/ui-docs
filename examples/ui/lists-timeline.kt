@Composable
fun Example() {
    InnoTimeline(
        listOf(
            InnoTimelineItem("[[Передан курьеру|Handed to the courier]]", time = "14:10", icon = InnoIcons.MapPin, tone = InnoTone.Brand),
            InnoTimelineItem("[[Оплачен|Paid]]", time = "12:45", description = "[[Картой, 120 000 сум|By card, 120,000 UZS]]", icon = InnoIcons.Check, tone = InnoTone.Success),
            InnoTimelineItem("[[Заказ создан|Order created]]", time = "12:40"),
        ),
    )
}
