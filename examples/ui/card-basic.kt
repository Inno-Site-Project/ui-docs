@Composable
fun Example() {
    InnoCard {
        InnoCardHeader(
            "[[Место на диске|Storage]]",
            description = "[[Фото и файлы сайта|Site photos and files]]",
            action = { InnoButton("[[Очистить|Clean up]]", variant = InnoButtonVariant.Outline, size = InnoButtonSize.Sm) {} },
        )
        InnoCardBody { InnoProgress(66f) }
        InnoCardFooter { InnoBody("[[Занято 6,6 из 10 ГБ|6.6 of 10 GB used]]", color = InnoTheme.colors.mutedForeground) }
    }
}
