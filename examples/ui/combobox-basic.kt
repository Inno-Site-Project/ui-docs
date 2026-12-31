@Composable
fun Example() {
    var store by remember { mutableStateOf<String?>(null) }
    InnoCombobox(
        store,
        listOf(
            InnoOption("t1", "[[Ташкент, Чиланзар|Tashkent, Chilanzar]]", hint = "T1"),
            InnoOption("t2", "[[Ташкент, Сергели|Tashkent, Sergeli]]", hint = "T2"),
            InnoOption("s1", "[[Самарканд|Samarkand]]", hint = "S1"),
            InnoOption("b1", "[[Бухара|Bukhara]]", hint = "B1", enabled = false),
        ),
        placeholder = "[[Выберите склад|Choose a warehouse]]",
    ) { store = it }
}
