struct Example: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            InnoSpinner(label: "[[Загружаем|Loading]]")
            InnoCard {
                InnoCardBody(top: true) {
                    InnoSkeleton().frame(width: 220, height: 20)
                    InnoSkeleton().frame(height: 20)
                    InnoSkeleton().frame(width: 160, height: 20)
                }
            }
        }
    }
}
