@Composable
fun Example() {
    var target by remember { mutableStateOf("home") }
    InnoSelect(
        target,
        listOf(
            InnoOption("home", "[[Главная|Home]]", group = "[[Страницы|Pages]]"),
            InnoOption("about", "[[О компании|About]]", group = "[[Страницы|Pages]]"),
            InnoOption("phone", "[[Телефон|Phone]]", group = "[[Связь|Contact]]"),
            InnoOption("telegram", "Telegram", group = "[[Связь|Contact]]"),
        ),
    ) { target = it }
}
