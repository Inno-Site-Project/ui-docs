@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { InnoBody("[[Поиск|Search]]"); InnoKbd("Ctrl K") }
        InnoSeparator()
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { InnoBody("[[Сохранить|Save]]"); InnoKbd("Ctrl S") }
    }
}
