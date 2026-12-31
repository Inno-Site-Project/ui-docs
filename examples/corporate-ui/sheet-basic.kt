@Composable
fun Example() {
    var open by remember { mutableStateOf(false) }
    CorpButton("[[Контакты|Contacts]]", variant = CorpButtonVariant.Outline) { open = true }
    CorpSheet(open, onDismiss = { open = false }, title = "[[Контакты|Contacts]]") {
        CorpParagraph("[[Ташкент, улица Примерная, 1. Каждый день с 9:00 до 18:00.|1 Sample street, Tashkent. Every day from 9:00 to 18:00.]]")
    }
}
