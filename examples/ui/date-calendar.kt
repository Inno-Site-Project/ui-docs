@Composable
fun Example() {
    var day by remember { mutableStateOf(InnoDate(2026, 12, 20)) }
    InnoCard { InnoCalendar(day) { day = it } }
}
