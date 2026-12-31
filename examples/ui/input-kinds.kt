@Composable
fun Example() {
    var query by remember { mutableStateOf("") }
    var site by remember { mutableStateOf("cafe") }
    var password by remember { mutableStateOf("secret-123") }
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoSearchInput(query, placeholder = "[[Найти заказ|Find an order]]") { query = it }
        InnoInputGroup(site, prefix = "https://", suffix = ".on-inno.site") { site = it }
        InnoPasswordInput(password) { password = it }
    }
}
