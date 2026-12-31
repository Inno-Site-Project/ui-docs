@Composable
fun Example() {
    var view by remember { mutableStateOf("day") }
    InnoSegmented(view, listOf(InnoSegment("day", "[[День|Day]]"), InnoSegment("month", "[[Месяц|Month]]", InnoIcons.CalendarDays))) { view = it }
}
