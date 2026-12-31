struct Example: View {
    @State private var query = ""
    @State private var site = "cafe"
    @State private var password = "secret-123"

    var body: some View {
        VStack(spacing: 16) {
            InnoSearchInput(text: $query, placeholder: "[[Найти заказ|Find an order]]")
            InnoInputGroup(text: $site, prefix: "https://", suffix: ".on-inno.site")
            InnoPasswordInput(text: $password)
        }
    }
}
