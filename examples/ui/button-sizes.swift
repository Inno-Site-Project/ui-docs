struct Example: View {
    var body: some View {
        InnoFlow(spacing: 12) {
            InnoButton("Sm", size: .sm) {}
            InnoButton("Md", size: .md) {}
            InnoButton("Lg", size: .lg) {}
            InnoButton("Xl", size: .xl) {}
            InnoIconButton(.plus, label: "[[Добавить|Add]]") {}
            InnoIconButton(.plus, label: "[[Добавить|Add]]", variant: .outline, size: .sm) {}
        }
    }
}
