@Composable
fun Example() {
    var city by remember { mutableStateOf("tashkent") }
    val cities = listOf(
        InnoOption("tashkent", "[[Ташкент|Tashkent]]"),
        InnoOption("samarkand", "[[Самарканд|Samarkand]]"),
        InnoOption("bukhara", "[[Бухара|Bukhara]]"),
        InnoOption("nukus", "[[Нукус, скоро|Nukus, soon]]", enabled = false),
    )
    InnoField("[[Город|City]]") { InnoSelect(city, cities) { city = it } }
}
