@Composable
fun Example() {
    var open by remember { mutableStateOf(false) }
    var name by remember { mutableStateOf("[[Кофейня|Coffee shop]]") }
    InnoButton("[[Переименовать|Rename]]") { open = true }
    InnoDialog(
        open,
        onDismiss = { open = false },
        title = "[[Название сайта|Site name]]",
        description = "[[Адрес сайта не изменится|The site address stays the same]]",
        size = InnoOverlaySize.Sm,
        actions = {
            InnoButton("[[Отмена|Cancel]]", variant = InnoButtonVariant.Outline) { open = false }
            InnoButton("[[Сохранить|Save]]") { open = false }
        },
    ) {
        InnoField("[[Название|Name]]") { InnoInput(name) { name = it } }
    }
}
