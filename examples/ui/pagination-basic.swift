struct Example: View {
    @State private var page = 4

    var body: some View {
        InnoPagination(page: $page, total: 20)
    }
}
