struct Example: View {
    // [[Уведомления показывает InnoTheme в корне приложения|InnoTheme at the app root shows the toasts]]
    @Environment(\.innoToast) private var toast

    var body: some View {
        HStack(spacing: 12) {
            InnoButton("[[Сохранить|Save]]") { toast.show("[[Сохранено|Saved]]", description: "[[Изменения уже на сайте|The changes are live]]") }
            InnoButton("[[Показать ошибку|Show an error]]", variant: .outline) { toast.show("[[Нет связи|No connection]]", tone: .error) }
        }
    }
}
