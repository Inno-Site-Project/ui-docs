@Composable
fun Example() {
    var open by remember { mutableStateOf(false) }
    InnoButton("[[Открыть заказ|Open the order]]", variant = InnoButtonVariant.Outline) { open = true }
    InnoSheet(
        open,
        onDismiss = { open = false },
        title = "[[Заказ 1042|Order 1042]]",
        description = "[[Принят сегодня в 12:40|Received today at 12:40]]",
        size = InnoOverlaySize.Sm,
        actions = { InnoButton("[[Готово|Done]]") { open = false } },
    ) {
        InnoSheetCard(title = "[[Клиент|Customer]]") {
            InnoDescriptionList(listOf(InnoDescription("[[Имя|Name]]", "[[Алишер|Alisher]]"), InnoDescription("[[Сумма|Total]]", "120 000")))
        }
    }
}
