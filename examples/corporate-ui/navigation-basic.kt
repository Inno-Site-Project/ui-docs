@Composable
fun Example(open: (String) -> Unit) {
    var page by remember { mutableStateOf(4) }
    Column(verticalArrangement = Arrangement.spacedBy(24.dp)) {
        CorpBreadcrumbs(listOf(CorpLink("[[Главная|Home]]") { open("home") }, CorpLink("[[Услуги|Services]]") { open("services") }, CorpLink("[[Монтаж|Installation]]")))
        CorpPagination(page, pages = 12) { page = it }
    }
}
