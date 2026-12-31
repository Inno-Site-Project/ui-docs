struct Example: View {
    @State private var name = ""
    @State private var phone = "90"
    @State private var city: String? = "tashkent"
    @State private var note = ""

    var body: some View {
        VStack(spacing: 20) {
            CorpField("[[Имя|Name]]", hint: "[[Как к вам обращаться|What should we call you]]") { CorpInput(text: $name) }
            CorpField("[[Телефон|Phone]]", error: "[[Проверьте номер|Check the number]]") { CorpPhoneInput(text: $phone) }
            CorpField("[[Город|City]]") {
                CorpSelect(selection: $city, options: [CorpOption("[[Ташкент|Tashkent]]", value: "tashkent"), CorpOption("[[Самарканд|Samarkand]]", value: "samarkand")])
            }
            CorpField("[[Комментарий|Comment]]", optional: true) { CorpTextarea(text: $note) }
        }
    }
}
