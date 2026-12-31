struct Example: View {
    var body: some View {
        InnoFlow {
            CorpButton("Sm", size: .sm) {}
            CorpButton("Md", size: .md) {}
            CorpButton("Lg", size: .lg) {}
            CorpIconButton(.search, label: "[[Поиск|Search]]") {}
            CorpButton("[[Скачать|Download]]", icon: .download, variant: .dark) {}
            CorpButton("[[Подробнее|Learn more]]", variant: .link, arrow: true) {}
            CorpButton("[[Недоступна|Disabled]]") {}.disabled(true)
        }
    }
}
