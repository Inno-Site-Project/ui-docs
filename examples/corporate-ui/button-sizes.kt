@Composable
fun Example() {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        CorpButton("Sm", size = CorpButtonSize.Sm) {}
        CorpButton("Md", size = CorpButtonSize.Md) {}
        CorpButton("Lg", size = CorpButtonSize.Lg) {}
        CorpIconButton(InnoIcons.Search, "[[Поиск|Search]]") {}
        CorpButton("[[Скачать|Download]]", variant = CorpButtonVariant.Dark, icon = { InnoIcon(InnoIcons.Download) }) {}
        CorpButton("[[Подробнее|Learn more]]", variant = CorpButtonVariant.Link, arrow = true) {}
        CorpButton("[[Недоступна|Disabled]]", enabled = false) {}
    }
}
