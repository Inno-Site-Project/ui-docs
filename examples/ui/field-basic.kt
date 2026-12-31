@Composable
fun Example() {
    var name by remember { mutableStateOf("") }
    var mail by remember { mutableStateOf("info@") }
    var note by remember { mutableStateOf("") }
    Column(verticalArrangement = Arrangement.spacedBy(20.dp)) {
        InnoField("[[Название|Name]]", hint = "[[Видно клиентам|Visible to customers]]") {
            InnoInput(name, placeholder = "[[Кофейня на углу|Corner coffee shop]]") { name = it }
        }
        InnoField("E-mail", error = "[[Проверьте адрес|Check the address]]") {
            InnoInput(mail, keyboardType = KeyboardType.Email) { mail = it }
        }
        InnoField("[[Комментарий|Comment]]", optional = true) { InnoTextarea(note) { note = it } }
    }
}
