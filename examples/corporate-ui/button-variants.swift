struct Example: View {
    var body: some View {
        VStack(spacing: 8) {
            CorpButton("[[Основная|Primary]]", arrow: true, expand: true) {}
            CorpButton("[[Тёмная|Dark]]", variant: .dark, arrow: true, expand: true) {}
            CorpButton("[[Мягкая|Soft]]", variant: .soft, arrow: true, expand: true) {}
            CorpButton("[[Контурная|Outline]]", variant: .outline, arrow: true, expand: true) {}
            CorpButton("[[Прозрачная|Ghost]]", variant: .ghost, arrow: true, expand: true) {}
            CorpButton("[[Удалить|Delete]]", variant: .danger, arrow: true, expand: true) {}
        }
    }
}
