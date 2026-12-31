@Composable
fun Example(open: (String) -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoMediaCard("[[Новый офис|New office]]", description = "[[Переехали ближе к метро.|We moved closer to the metro.]]", image = painterResource(R.drawable.office), onClick = { open("office") })
        InnoNewsCard("[[Работаем без выходных|Open every day]]", excerpt = "[[Теперь и в воскресенье с 10:00.|Now on Sundays too, from 10:00.]]", image = painterResource(R.drawable.work), date = "[[12 декабря 2026|December 12, 2026]]") { open("news") }
    }
}
