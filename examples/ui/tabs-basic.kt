@Composable
fun Example() {
    var tab by remember { mutableStateOf("new") }
    Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
        InnoTabs(tab, listOf(InnoTab("new", "[[Новые|New]]", count = 3), InnoTab("done", "[[Выполненные|Completed]]", count = 18), InnoTab("cancelled", "[[Отменённые|Cancelled]]"))) { tab = it }
        InnoCard {
            InnoCardBody(top = true) {
                when (tab) {
                    "new" -> InnoBody("[[Три заказа ждут ответа.|Three orders need a reply.]]")
                    "done" -> InnoBody("[[Все доставлены.|All delivered.]]")
                    else -> InnoBody("[[Отмен нет.|No cancellations.]]")
                }
            }
        }
    }
}
