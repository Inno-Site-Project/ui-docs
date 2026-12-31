struct Example: View {
    @State private var stars = 4

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            InnoRating(5)
            InnoRating(Double(stars)) { stars = $0 }
        }
    }
}
