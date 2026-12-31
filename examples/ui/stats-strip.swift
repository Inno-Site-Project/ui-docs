struct Example: View {
    var body: some View {
        InnoStatStrip([
            InnoStatCard("[[Посещения|Visits]]", value: "1 284", delta: "12%", spark: [3, 5, 4, 8, 7, 9, 12]),
            InnoStatCard("[[Заказы|Orders]]", value: "86", delta: "4%", up: false),
            InnoStatCard("[[Выручка, сум|Revenue, UZS]]", value: "[[9,4 млн|9.4M]]"),
        ])
    }
}
