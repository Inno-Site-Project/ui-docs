@Composable
fun Example(open: (String) -> Unit) {
    CorpNews(
        listOf(
            CorpNewsEntry("[[Открыли новый склад|New warehouse opened]]", excerpt = "[[Доставляем в день заказа.|We now deliver the same day.]]", image = painterResource(R.drawable.office), date = "[[12 декабря 2026|December 12, 2026]]") { open("1") },
            CorpNewsEntry("[[Работаем без выходных|Open every day]]", image = painterResource(R.drawable.work), date = "[[3 декабря 2026|December 3, 2026]]") { open("2") },
            CorpNewsEntry("[[Как подготовить офис к переезду|Preparing an office for a move]]", image = painterResource(R.drawable.hero), date = "[[20 ноября 2026|November 20, 2026]]") { open("3") },
        ),
        moreLabel = "[[Все новости|All news]]",
        onMore = { open("news") },
    )
}
