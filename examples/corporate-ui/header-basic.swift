struct Example: View {
    let open: (String) -> Void
    @State private var mode = InnoThemeMode.light
    @State private var lang = "ru"

    var body: some View {
        CorpHeader(
            nav: [
                CorpNavItem("[[Решения|Solutions]]", description: "[[Что мы делаем для бизнеса|What we do for business]]", children: [
                    CorpNavItem("[[Оборудование|Equipment]]", description: "[[Поставка и установка|Supply and installation]]") { open("equipment") },
                    CorpNavItem("[[Сервис|Service]]", description: "[[Обслуживание по договору|Maintenance contracts]]") { open("service") },
                ]),
                CorpNavItem("[[Новости|News]]") { open("news") },
            ],
            actionLabel: "[[Связаться|Contact us]]",
            onAction: { open("form") }
        ) {
            InnoBody("[[Компания|Company]]")
        } tools: {
            CorpThemeMenu(selection: $mode)
            CorpLanguagePanel(selection: $lang, languages: [CorpLanguage("ru", "Русский"), CorpLanguage("uz", "Oʻzbekcha"), CorpLanguage("en", "English")])
        }
    }
}
