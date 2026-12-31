struct Example: View {
    @State private var store: String?

    var body: some View {
        InnoCombobox(selection: $store, options: [
            InnoOption("[[Ташкент, Чиланзар|Tashkent, Chilanzar]]", value: "t1", hint: "T1"),
            InnoOption("[[Ташкент, Сергели|Tashkent, Sergeli]]", value: "t2", hint: "T2"),
            InnoOption("[[Самарканд|Samarkand]]", value: "s1", hint: "S1"),
            InnoOption("[[Бухара|Bukhara]]", value: "b1", hint: "B1", enabled: false),
        ], placeholder: "[[Выберите склад|Choose a warehouse]]")
    }
}
