@Composable
fun Example(open: (String) -> Unit) {
    CorpFooter(
        slogan = "[[Оборудование и сервис для бизнеса|Equipment and service for business]]",
        contacts = listOf(
            CorpContact("+998 00 000 00 00", icon = InnoIcons.Phone) { open("tel:+998000000000") },
            CorpContact("[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]", icon = InnoIcons.MapPin),
        ),
        columns = listOf(
            CorpFooterColumn("[[Решения|Solutions]]", listOf(CorpLink("[[Оборудование|Equipment]]") { open("equipment") }, CorpLink("[[Сервис|Service]]") { open("service") })),
            CorpFooterColumn("[[Компания|Company]]", listOf(CorpLink("[[О нас|About us]]") { open("about") }, CorpLink("[[Новости|News]]") { open("news") })),
        ),
        note = "[[© 2026 Компания|© 2026 Company]]",
        links = listOf(CorpLink("[[Конфиденциальность|Privacy]]") { open("privacy") }),
    ) { InnoBody("[[Компания|Company]]") }
}
