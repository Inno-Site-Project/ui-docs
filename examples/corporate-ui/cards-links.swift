struct Example: View {
    let open: (String) -> Void

    var body: some View {
        CorpLinkCards([
            CorpLinkCard("[[Обслуживание по договору|Maintenance contract]]", label: "[[Услуга|Service]]", image: Image("hero")) { open("contract") },
            CorpLinkCard("[[Как выбрать оборудование|How to choose equipment]]", label: "[[Статья|Article]]", image: Image("office")) { open("guide") },
            CorpLinkCard("[[Офис на 200 мест|An office for 200 people]]", label: "[[Проект|Project]]") { open("project") },
            CorpLinkCard("[[Инженер сервиса|Service engineer]]", label: "[[Вакансия|Job]]") { open("job") },
        ], columns: 2)
    }
}
