struct Example: View {
    @State private var code = ""
    @State private var done = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            InnoOtpInput(text: $code, length: 6) { done = $0 }
            InnoBody(done.isEmpty ? "[[Введите код из SMS|Enter the code from the SMS]]" : "[[Введён код|Code entered]]: \(done)")
        }
    }
}
