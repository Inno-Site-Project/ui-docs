struct Example: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            HStack { InnoBody("[[Поиск|Search]]"); InnoKbd("⌘ K") }
            InnoSeparator()
            HStack { InnoBody("[[Сохранить|Save]]"); InnoKbd("⌘ S") }
        }
    }
}
