struct Example: View {
    @Environment(\.inno) private var theme

    var body: some View {
        InnoCard {
            InnoCardHeader("[[Заказы за неделю|Orders this week]]")
            InnoCardBody { InnoBarChart([4, 8, 6, 10, 7, 12, 9], labels: theme.text.week) }
        }
    }
}
