@Composable
fun Example() {
    // [[InnoToastProvider стоит один раз вокруг приложения|InnoToastProvider wraps the app once]]
    val toast = LocalInnoToast.current
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoButton("[[Сохранить|Save]]") { toast.show("[[Сохранено|Saved]]", "[[Изменения уже на сайте|The changes are live]]") }
        InnoButton("[[Показать ошибку|Show an error]]", variant = InnoButtonVariant.Outline) { toast.show("[[Нет связи|No connection]]", tone = InnoToastTone.Error) }
    }
}
