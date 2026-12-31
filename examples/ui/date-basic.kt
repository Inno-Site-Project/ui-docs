@Composable
fun Example() {
    var day by remember { mutableStateOf(InnoDate(2026, 12, 20)) }
    var opens by remember { mutableStateOf(InnoTime(9, 0)) }
    var publish by remember { mutableStateOf(InnoDateTime(day, opens)) }
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoField("[[День доставки|Delivery day]]") { InnoDatePicker(day, min = InnoDate(2026, 12, 15)) { day = it } }
        InnoField("[[Открытие|Opening time]]") { InnoTimePicker(opens, step = 15) { opens = it } }
        InnoField("[[Публикация|Publish at]]") { InnoDateTimePicker(publish) { publish = it } }
    }
}
