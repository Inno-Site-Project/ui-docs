@Composable
fun Example() {
    var on by remember { mutableStateOf(true) }
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoSwitch(on, label = "[[Сайт виден всем|The site is public]]") { on = it }
        InnoLabel(if (on) "[[Сайт виден всем|The site is public]]" else "[[Сайт скрыт|The site is hidden]]")
    }
}
