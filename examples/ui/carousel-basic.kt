@Composable
fun Example() {
    val photos = listOf(R.drawable.office, R.drawable.work, R.drawable.hero)
    InnoCarousel(photos.size, height = 200.dp, interval = 6000, label = "[[Фото офиса|Office photos]]") { i ->
        Image(painterResource(photos[i]), contentDescription = null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
    }
}
