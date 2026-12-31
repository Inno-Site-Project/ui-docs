struct Example: View {
    @State private var agree = true
    @State private var reply: String? = "call"
    @State private var news = true

    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            CorpCheckbox(isOn: $agree, label: "[[Согласен на обработку данных|I agree to data processing]]")
            CorpRadioGroup(selection: $reply, options: [CorpOption("[[Позвонить|Call me]]", value: "call"), CorpOption("[[Написать|Text me]]", value: "text")])
            CorpSwitch(isOn: $news, label: "[[Получать новости|Send me news]]")
        }
    }
}
