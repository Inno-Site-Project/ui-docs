@Composable
fun Example() {
    // [[CorpToastProvider стоит один раз вокруг приложения|CorpToastProvider wraps the app once]]
    val toast = LocalCorpToast.current
    CorpButton("[[Отправить|Send]]") { toast.show("[[Заявка отправлена|Request sent]]", "[[Скоро перезвоним|We will call you soon]]") }
}
