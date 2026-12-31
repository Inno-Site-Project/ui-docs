struct Example: View {
    // [[Уведомления показывает CorpTheme в корне приложения|CorpTheme at the app root shows the toasts]]
    @Environment(\.innoToast) private var toast

    var body: some View {
        CorpButton("[[Отправить|Send]]") { toast.show("[[Заявка отправлена|Request sent]]", description: "[[Скоро перезвоним|We will call you soon]]") }
    }
}
