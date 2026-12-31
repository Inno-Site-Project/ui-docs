@Composable
fun Example() {
    var code by remember { mutableStateOf("") }
    var done by remember { mutableStateOf("") }
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoOtpInput(code, length = 6, onComplete = { done = it }) { code = it }
        InnoBody(if (done.isEmpty()) "[[Введите код из SMS|Enter the code from the SMS]]" else "[[Введён код|Code entered]]: $done", color = InnoTheme.colors.mutedForeground)
    }
}
