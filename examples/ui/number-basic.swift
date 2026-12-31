struct Example: View {
    @State private var count: Double? = 2

    var body: some View {
        InnoNumberInput(value: $count, in: 1...99)
    }
}
