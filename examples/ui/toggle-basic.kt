@Composable
fun Example() {
    var starred by remember { mutableStateOf(true) }
    var alerts by remember { mutableStateOf(false) }
    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        InnoToggle(starred, InnoIcons.Star, "[[Избранное|Favourite]]") { starred = it }
        InnoToggle(alerts, InnoIcons.Bell, "[[Уведомления|Notifications]]") { alerts = it }
    }
}
