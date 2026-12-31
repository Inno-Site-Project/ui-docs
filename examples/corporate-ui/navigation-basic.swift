struct Example: View {
    let open: (String) -> Void
    @State private var page = 4

    var body: some View {
        VStack(alignment: .leading, spacing: 24) {
            CorpBreadcrumbs([
                CorpLink("[[Главная|Home]]") { open("home") },
                CorpLink("[[Услуги|Services]]") { open("services") },
                CorpLink("[[Монтаж|Installation]]"),
            ])
            CorpPagination(page: $page, pages: 12)
        }
    }
}
