struct Example: View {
    var body: some View {
        VStack(spacing: 16) {
            InnoProgress(40)
            InnoProgress(85)
            InnoProgress(97)
            InnoProgress(60, tone: .success)
        }
    }
}
