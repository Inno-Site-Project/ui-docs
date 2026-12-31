@Composable
fun Example() {
    var city by remember { mutableStateOf("[[Ташкент|Tashkent]]") }
    CorpDropdownMenu(
        listOf(
            CorpMenuItem("[[Ташкент|Tashkent]]", active = city == "[[Ташкент|Tashkent]]") { city = "[[Ташкент|Tashkent]]" },
            CorpMenuItem("[[Самарканд|Samarkand]]", active = city == "[[Самарканд|Samarkand]]") { city = "[[Самарканд|Samarkand]]" },
            CorpMenuItem("[[Нукус|Nukus]]", enabled = false) {},
        ),
        align = InnoAlign.Start,
    ) { open -> CorpButton(city, variant = CorpButtonVariant.Dark, onClick = open) }
}
