@Composable
fun Example() {
    var tab by remember { mutableStateOf("offices") }
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        CorpTabs(tab, listOf(CorpTab("offices", "[[Офисы|Offices]]"), CorpTab("shops", "[[Магазины|Shops]]"))) { tab = it }
        CorpParagraph(if (tab == "offices") "[[Офисы от 50 до 500 мест.|Offices for 50 to 500 people.]]" else "[[Магазины и витрины.|Shops and shop windows.]]")
    }
}
