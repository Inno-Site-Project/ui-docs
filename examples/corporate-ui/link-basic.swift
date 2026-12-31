struct Example: View {
    let openNews: () -> Void

    var body: some View {
        CorpMoreLink("[[Все новости|All news]]", action: openNews)
    }
}
