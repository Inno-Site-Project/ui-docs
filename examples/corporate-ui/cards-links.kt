@Composable
fun Example(open: (String) -> Unit) {
    CorpLinkCards(
        listOf(
            CorpLinkCard("[[Обслуживание по договору|Maintenance contract]]", label = "[[Услуга|Service]]", image = painterResource(R.drawable.hero)) { open("contract") },
            CorpLinkCard("[[Как выбрать оборудование|How to choose equipment]]", label = "[[Статья|Article]]", image = painterResource(R.drawable.office)) { open("guide") },
            CorpLinkCard("[[Офис на 200 мест|An office for 200 people]]", label = "[[Проект|Project]]") { open("project") },
            CorpLinkCard("[[Инженер сервиса|Service engineer]]", label = "[[Вакансия|Job]]") { open("job") },
        ),
        columns = 2,
    )
}
