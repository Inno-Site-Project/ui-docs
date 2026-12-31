struct Example: View {
    @State private var saving = false

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            InnoButton("[[Сохранить|Save]]", loading: saving) {
                saving = true
                Task {
                    try? await Task.sleep(for: .seconds(1.5))
                    saving = false
                }
            }
            InnoButton("[[Недоступна|Disabled]]") {}.disabled(true)
            InnoButton("[[На всю ширину|Full width]]", variant: .outline, expand: true) {}
        }
    }
}
