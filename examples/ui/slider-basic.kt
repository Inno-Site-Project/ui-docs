@Composable
fun Example() {
    var price by remember { mutableStateOf(200f to 700f) }
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoRangeSlider(price.first, price.second, max = 1000f, step = 50f, label = "[[Цена|Price]]") { from, to -> price = from to to }
        InnoBody("[[Цена, тыс. сум|Price, thousand UZS]]: ${price.first.toInt()} – ${price.second.toInt()}", color = InnoTheme.colors.mutedForeground)
    }
}
