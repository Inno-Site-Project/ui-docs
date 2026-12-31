struct Example: View {
    @State private var open = false
    @State private var name = "[[Кофейня|Coffee shop]]"

    var body: some View {
        InnoButton("[[Переименовать|Rename]]") { open = true }
            .innoDialog(isPresented: $open, title: "[[Название сайта|Site name]]", description: "[[Адрес сайта не изменится|The site address stays the same]]", size: .sm) {
                InnoField("[[Название|Name]]") { InnoInput(text: $name) }
            } actions: {
                InnoButton("[[Отмена|Cancel]]", variant: .outline) { open = false }
                InnoButton("[[Сохранить|Save]]") { open = false }
            }
    }
}
