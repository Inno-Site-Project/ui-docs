@Composable
fun Example() {
    var stars by remember { mutableStateOf(4) }
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoRating(5f)
        InnoRating(stars.toFloat(), onChange = { stars = it })
    }
}
