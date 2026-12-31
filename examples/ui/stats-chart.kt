@Composable
fun Example() {
    InnoCard {
        InnoCardHeader("[[Заказы за неделю|Orders this week]]")
        InnoCardBody { InnoBarChart(listOf(4f, 8f, 6f, 10f, 7f, 12f, 9f), labels = InnoTheme.text.week) }
    }
}
