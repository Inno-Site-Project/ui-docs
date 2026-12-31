@Composable
fun Example() {
    var tab by remember { mutableStateOf("general") }
    Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
        InnoSideTabs(
            tab,
            listOf(
                InnoTab("general", "[[Общие|General]]", icon = InnoIcons.Settings),
                InnoTab("domains", "[[Домены|Domains]]", icon = InnoIcons.Globe),
                InnoTab("alerts", "[[Уведомления|Notifications]]", icon = InnoIcons.Bell),
            ),
        ) { tab = it }
        InnoCard(Modifier.weight(1f)) {
            InnoCardBody(top = true) {
                when (tab) {
                    "general" -> InnoBody("[[Название, язык и часовой пояс.|Name, language and time zone.]]")
                    "domains" -> InnoBody("[[Адреса сайта.|Site addresses.]]")
                    else -> InnoBody("[[Почта и Telegram.|E-mail and Telegram.]]")
                }
            }
        }
    }
}
