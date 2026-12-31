@Composable
fun Example() {
    InnoTooltip("[[Поделиться ссылкой|Share the link]]") {
        InnoIconButton(InnoIcons.Link, "[[Поделиться ссылкой|Share the link]]", variant = InnoButtonVariant.Outline) {}
    }
}
