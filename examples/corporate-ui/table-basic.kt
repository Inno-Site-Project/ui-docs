@Composable
fun Example() {
    val rows = listOf(
        listOf("[[Осмотр|Inspection]]", "[[1 день|1 day]]", "[[Бесплатно|Free]]"),
        listOf("[[Монтаж|Installation]]", "[[3 дня|3 days]]", "[[от 900 000 сум|from 900,000 UZS]]"),
    )
    CorpTable(listOf("[[Услуга|Service]]", "[[Срок|Time]]", "[[Цена|Price]]"), rows = rows.size) { row, column -> InnoBody(rows[row][column]) }
}
