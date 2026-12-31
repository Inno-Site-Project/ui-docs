@Composable
fun Example() {
    var open by remember { mutableStateOf(false) }
    CorpButton("[[Условия сервиса|Service terms]]") { open = true }
    CorpDialog(
        open,
        onDismiss = { open = false },
        title = "[[Условия сервиса|Service terms]]",
        description = "[[Коротко о главном|The short version]]",
        actions = { CorpButton("[[Понятно|Got it]]", variant = CorpButtonVariant.Dark) { open = false } },
    ) {
        CorpParagraph("[[Мастер приезжает в день обращения. Гарантия на работу три года.|A technician comes the day you call. The work is guaranteed for three years.]]")
    }
}
