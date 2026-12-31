@Composable
fun Example() {
    InnoStatStrip(
        listOf(
            { InnoStatCard("[[Посещения|Visits]]", "1 284", delta = "12%", spark = listOf(3f, 5f, 4f, 8f, 7f, 9f, 12f)) },
            { InnoStatCard("[[Заказы|Orders]]", "86", delta = "4%", up = false) },
            { InnoStatCard("[[Выручка, сум|Revenue, UZS]]", "[[9,4 млн|9.4M]]") },
        ),
    )
}
