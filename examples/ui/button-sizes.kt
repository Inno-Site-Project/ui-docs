@Composable
fun Example() {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoButton("Sm", size = InnoButtonSize.Sm) {}
        InnoButton("Md", size = InnoButtonSize.Md) {}
        InnoButton("Lg", size = InnoButtonSize.Lg) {}
        InnoButton("Xl", size = InnoButtonSize.Xl) {}
        InnoIconButton(InnoIcons.Plus, "[[Добавить|Add]]") {}
        InnoIconButton(InnoIcons.Plus, "[[Добавить|Add]]", variant = InnoButtonVariant.Outline, size = InnoButtonSize.Sm) {}
    }
}
