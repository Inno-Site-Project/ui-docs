struct Example: View {
    @Environment(\.inno) private var theme

    var body: some View {
        VStack(spacing: 16) {
            InnoArt(.empty)
            InnoArt(.notFound)
            InnoPattern(.sceneSite, tone: .orange)
                .frame(height: 200)
                .background(theme.colors.brand)
        }
    }
}
