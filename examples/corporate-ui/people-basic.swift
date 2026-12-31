struct Example: View {
    var body: some View {
        CorpGrid(columns: 2) {
            CorpPersonCard("[[Алишер Каримов|Alisher Karimov]]", role: "[[Инженер|Engineer]]")
            CorpQuoteCard("[[Мастер приехал в тот же день.|The technician came the same day.]]", name: "[[Мадина Юсупова|Madina Yusupova]]", role: "[[Управляющая кафе|Cafe manager]]", rating: 5)
        }
    }
}
