struct Example: View {
    @State private var busy = false

    var body: some View {
        CorpSubmitButton(busy ? "[[Отправляем|Sending]]" : "[[Отправить|Send]]", busy: busy) {
            busy = true
            Task {
                try? await Task.sleep(for: .seconds(1.5))
                busy = false
            }
        }
    }
}
