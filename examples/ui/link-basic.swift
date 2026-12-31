struct Example: View {
    let openNews: () -> Void

    var body: some View {
        InnoArrowLink("[[Все новости|All news]]", action: openNews)
    }
}
