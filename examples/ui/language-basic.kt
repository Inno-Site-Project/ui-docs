@Composable
fun Example() {
    var lang by remember { mutableStateOf("uz") }
    val languages = listOf(InnoLanguage("uz", "Oʻzbekcha"), InnoLanguage("ru", "Русский"), InnoLanguage("en", "English"))
    InnoLanguageSwitcher(lang, languages) { lang = it }
}
