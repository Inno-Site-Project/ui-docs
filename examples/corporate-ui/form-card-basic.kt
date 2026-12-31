@Composable
fun Example() {
    // [[CorpToastProvider стоит один раз вокруг приложения|CorpToastProvider wraps the app once]]
    val toast = LocalCorpToast.current
    var name by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }
    CorpFormCard(title = "[[Оставьте заявку|Send a request]]", description = "[[Перезвоним в течение часа.|We call back within an hour.]]") {
        CorpField("[[Имя|Name]]") { CorpInput(name) { name = it } }
        CorpField("[[Телефон|Phone]]") { CorpPhoneInput(phone) { phone = it } }
        CorpSubmitButton("[[Отправить|Send]]") { toast.show("[[Заявка отправлена|Request sent]]") }
    }
}
