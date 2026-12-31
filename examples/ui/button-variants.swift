struct Example: View {
    var body: some View {
        InnoFlow(spacing: 12) {
            InnoButton("[[Основная|Primary]]") {}
            InnoButton("[[Оранжевая|Brand]]", variant: .brand) {}
            InnoButton("[[Вторичная|Outline]]", variant: .outline) {}
            InnoButton("[[Прозрачная|Ghost]]", variant: .ghost) {}
            InnoButton("[[Мягкая|Soft]]", variant: .soft) {}
            InnoButton("[[Удалить|Delete]]", icon: .trash2, variant: .danger) {}
            InnoButton("[[Ссылка|Link]]", variant: .link) {}
        }
    }
}
