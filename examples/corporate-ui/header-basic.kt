@Composable
fun Example(open: (String) -> Unit) {
    var mode by remember { mutableStateOf(InnoThemeMode.Light) }
    var lang by remember { mutableStateOf("ru") }
    CorpHeader(
        logo = { InnoBody("[[Компания|Company]]") },
        nav = listOf(
            CorpNavItem(
                "[[Решения|Solutions]]",
                description = "[[Что мы делаем для бизнеса|What we do for business]]",
                children = listOf(
                    CorpNavItem("[[Оборудование|Equipment]]", description = "[[Поставка и установка|Supply and installation]]") { open("equipment") },
                    CorpNavItem("[[Сервис|Service]]", description = "[[Обслуживание по договору|Maintenance contracts]]") { open("service") },
                ),
            ),
            CorpNavItem("[[Новости|News]]") { open("news") },
        ),
        actionLabel = "[[Связаться|Contact us]]",
        onAction = { open("form") },
    ) {
        CorpThemeMenu(mode) { mode = it }
        CorpLanguagePanel(lang, listOf(CorpLanguage("ru", "Русский"), CorpLanguage("uz", "Oʻzbekcha"), CorpLanguage("en", "English"))) { lang = it }
    }
}
