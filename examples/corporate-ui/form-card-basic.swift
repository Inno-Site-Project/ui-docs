struct Example: View {
    // [[Уведомления показывает CorpTheme в корне приложения|CorpTheme at the app root shows the toasts]]
    @Environment(\.innoToast) private var toast
    @State private var name = ""
    @State private var phone = ""

    var body: some View {
        CorpFormCard(title: "[[Оставьте заявку|Send a request]]", description: "[[Перезвоним в течение часа.|We call back within an hour.]]") {
            CorpField("[[Имя|Name]]") { CorpInput(text: $name) }
            CorpField("[[Телефон|Phone]]") { CorpPhoneInput(text: $phone) }
            CorpSubmitButton("[[Отправить|Send]]") { toast.show("[[Заявка отправлена|Request sent]]") }
        }
    }
}
