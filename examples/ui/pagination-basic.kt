@Composable
fun Example() {
    var page by remember { mutableStateOf(4) }
    InnoPagination(page, total = 20) { page = it }
}
