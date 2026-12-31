@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoPersonCard("[[Мадина Юсупова|Madina Yusupova]]", role = "[[Управляющая|Manager]]")
        InnoReviewCard("[[Заказ привезли за час.|The order arrived within an hour.]]", author = "[[Алишер Каримов|Alisher Karimov]]", role = "[[Клиент|Customer]]", rating = 5f)
        InnoLogoTile("[[Партнёр|Partner]]")
    }
}
