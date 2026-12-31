struct Example: View {
    @State private var city: String? = "tashkent"

    var body: some View {
        InnoField("[[Город|City]]") {
            InnoSelect(selection: $city, options: [
                InnoOption("[[Ташкент|Tashkent]]", value: "tashkent"),
                InnoOption("[[Самарканд|Samarkand]]", value: "samarkand"),
                InnoOption("[[Бухара|Bukhara]]", value: "bukhara"),
                InnoOption("[[Нукус, скоро|Nukus, soon]]", value: "nukus", enabled: false),
            ])
        }
    }
}
