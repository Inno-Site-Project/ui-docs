@Composable
fun Example() {
    var busy by remember { mutableStateOf(false) }
    LaunchedEffect(busy) {
        if (busy) {
            delay(1500)
            busy = false
        }
    }
    CorpSubmitButton(if (busy) "[[Отправляем|Sending]]" else "[[Отправить|Send]]", busy = busy) { busy = true }
}
