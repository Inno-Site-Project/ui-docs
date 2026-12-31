struct Example: View {
    let open: (String) -> Void

    var body: some View {
        VStack(spacing: 16) {
            InnoMediaCard("[[Новый офис|New office]]", description: "[[Переехали ближе к метро.|We moved closer to the metro.]]", image: Image("office"), action: { open("office") })
            InnoNewsCard("[[Работаем без выходных|Open every day]]", excerpt: "[[Теперь и в воскресенье с 10:00.|Now on Sundays too, from 10:00.]]", image: Image("work"), date: "[[12 декабря 2026|December 12, 2026]]") { open("news") }
        }
    }
}
