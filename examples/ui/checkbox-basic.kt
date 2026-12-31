@Composable
fun Example() {
    var receipt by remember { mutableStateOf(true) }
    var keep by remember { mutableStateOf(false) }
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoCheckbox(receipt, label = "[[Присылать чек|Send me a receipt]]", description = "[[На почту после оплаты|By e-mail after payment]]") { receipt = it }
        InnoCheckbox(keep, label = "[[Запомнить меня|Remember me]]") { keep = it }
        InnoCheckbox(false, label = "[[Недоступно|Disabled]]", enabled = false) {}
    }
}
