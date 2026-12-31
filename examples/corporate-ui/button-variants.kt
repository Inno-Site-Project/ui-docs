@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        CorpButton("[[Основная|Primary]]", arrow = true, expand = true) {}
        CorpButton("[[Тёмная|Dark]]", variant = CorpButtonVariant.Dark, arrow = true, expand = true) {}
        CorpButton("[[Мягкая|Soft]]", variant = CorpButtonVariant.Soft, arrow = true, expand = true) {}
        CorpButton("[[Контурная|Outline]]", variant = CorpButtonVariant.Outline, arrow = true, expand = true) {}
        CorpButton("[[Прозрачная|Ghost]]", variant = CorpButtonVariant.Ghost, arrow = true, expand = true) {}
        CorpButton("[[Удалить|Delete]]", variant = CorpButtonVariant.Danger, arrow = true, expand = true) {}
    }
}
