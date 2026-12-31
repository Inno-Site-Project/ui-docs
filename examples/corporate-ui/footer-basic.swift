struct Example: View {
    let open: (String) -> Void

    var body: some View {
        CorpFooter(
            slogan: "[[Оборудование и сервис для бизнеса|Equipment and service for business]]",
            contacts: [
                CorpContact("+998 00 000 00 00", icon: .phone) { open("tel:+998000000000") },
                CorpContact("[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]", icon: .mapPin),
            ],
            columns: [
                CorpFooterColumn("[[Решения|Solutions]]", links: [CorpLink("[[Оборудование|Equipment]]") { open("equipment") }, CorpLink("[[Сервис|Service]]") { open("service") }]),
                CorpFooterColumn("[[Компания|Company]]", links: [CorpLink("[[О нас|About us]]") { open("about") }, CorpLink("[[Новости|News]]") { open("news") }]),
            ],
            note: "[[© 2026 Компания|© 2026 Company]]",
            links: [CorpLink("[[Конфиденциальность|Privacy]]") { open("privacy") }]
        ) {
            InnoBody("[[Компания|Company]]")
        }
    }
}
