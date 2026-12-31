@Composable
fun Example() {
    var agree by remember { mutableStateOf(true) }
    var reply by remember { mutableStateOf("call") }
    var news by remember { mutableStateOf(true) }
    Column(verticalArrangement = Arrangement.spacedBy(20.dp)) {
        CorpCheckbox(agree, label = "[[Согласен на обработку данных|I agree to data processing]]") { agree = it }
        CorpRadioGroup(reply, listOf(CorpOption("call", "[[Позвонить|Call me]]"), CorpOption("text", "[[Написать|Text me]]"))) { reply = it }
        CorpSwitch(news, label = "[[Получать новости|Send me news]]") { news = it }
    }
}
