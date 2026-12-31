struct Example: View {
    @State private var lang = "uz"

    var body: some View {
        InnoLanguageSwitcher(selection: $lang, languages: [
            InnoLanguage("uz", "Oʻzbekcha"),
            InnoLanguage("ru", "Русский"),
            InnoLanguage("en", "English"),
        ])
    }
}
