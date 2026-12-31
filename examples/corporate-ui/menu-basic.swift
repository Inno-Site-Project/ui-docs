struct Example: View {
    @State private var city = "[[Ташкент|Tashkent]]"

    var body: some View {
        CorpDropdownMenu([
            CorpMenuItem("[[Ташкент|Tashkent]]", active: city == "[[Ташкент|Tashkent]]") { city = "[[Ташкент|Tashkent]]" },
            CorpMenuItem("[[Самарканд|Samarkand]]", active: city == "[[Самарканд|Samarkand]]") { city = "[[Самарканд|Samarkand]]" },
            CorpMenuItem("[[Нукус|Nukus]]", enabled: false) {},
        ], align: .start) { open in
            CorpButton(city, variant: .dark, action: open)
        }
    }
}
