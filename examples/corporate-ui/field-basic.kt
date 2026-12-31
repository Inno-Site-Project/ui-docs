@Composable
fun Example() {
    var name by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("90") }
    var city by remember { mutableStateOf("tashkent") }
    var note by remember { mutableStateOf("") }
    Column(verticalArrangement = Arrangement.spacedBy(20.dp)) {
        CorpField("[[Имя|Name]]", hint = "[[Как к вам обращаться|What should we call you]]") { CorpInput(name) { name = it } }
        CorpField("[[Телефон|Phone]]", error = "[[Проверьте номер|Check the number]]") { CorpPhoneInput(phone) { phone = it } }
        CorpField("[[Город|City]]") {
            CorpSelect(city, listOf(CorpOption("tashkent", "[[Ташкент|Tashkent]]"), CorpOption("samarkand", "[[Самарканд|Samarkand]]"))) { city = it }
        }
        CorpField("[[Комментарий|Comment]]", optional = true) { CorpTextarea(note) { note = it } }
    }
}
