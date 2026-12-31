struct Example: View {
    var body: some View {
        InnoTimeline([
            InnoTimelineItem("[[Передан курьеру|Handed to the courier]]", time: "14:10", icon: .mapPin, tone: .brand),
            InnoTimelineItem("[[Оплачен|Paid]]", time: "12:45", description: "[[Картой, 120 000 сум|By card, 120,000 UZS]]", icon: .check, tone: .success),
            InnoTimelineItem("[[Заказ создан|Order created]]", time: "12:40"),
        ])
    }
}
