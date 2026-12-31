struct Example: View {
    @State private var open = false

    var body: some View {
        CorpButton("[[Условия сервиса|Service terms]]") { open = true }
            .corpDialog(isPresented: $open, title: "[[Условия сервиса|Service terms]]", description: "[[Коротко о главном|The short version]]") {
                CorpParagraph("[[Мастер приезжает в день обращения. Гарантия на работу три года.|A technician comes the day you call. The work is guaranteed for three years.]]")
            } actions: {
                CorpButton("[[Понятно|Got it]]", variant: .dark) { open = false }
            }
    }
}
