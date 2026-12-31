@Composable
fun Example() {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoButton("[[Основная|Primary]]") {}
        InnoButton("[[Оранжевая|Brand]]", variant = InnoButtonVariant.Brand) {}
        InnoButton("[[Вторичная|Outline]]", variant = InnoButtonVariant.Outline) {}
        InnoButton("[[Прозрачная|Ghost]]", variant = InnoButtonVariant.Ghost) {}
        InnoButton("[[Мягкая|Soft]]", variant = InnoButtonVariant.Soft) {}
        InnoButton("[[Удалить|Delete]]", variant = InnoButtonVariant.Danger, icon = { InnoIcon(InnoIcons.Trash2) }) {}
        InnoButton("[[Ссылка|Link]]", variant = InnoButtonVariant.Link) {}
    }
}
