struct Example: View {
    var body: some View {
        VStack(spacing: 16) {
            InnoPersonCard("[[Мадина Юсупова|Madina Yusupova]]", role: "[[Управляющая|Manager]]")
            InnoReviewCard("[[Заказ привезли за час.|The order arrived within an hour.]]", author: "[[Алишер Каримов|Alisher Karimov]]", role: "[[Клиент|Customer]]", rating: 5)
            InnoLogoTile("[[Партнёр|Partner]]")
        }
    }
}
