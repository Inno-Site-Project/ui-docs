struct Example: View {
    var body: some View {
        VStack(spacing: 16) {
            InnoPattern(.street).frame(height: 150)
            InnoPattern(.tiles, tone: .dark).frame(height: 160).background(Color(red: 0.09, green: 0.09, blue: 0.1))
            InnoPattern(.waves, tone: .peach).frame(height: 160).background(Color(red: 1, green: 0.9, blue: 0.84))
        }
    }
}
