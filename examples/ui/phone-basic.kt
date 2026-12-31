@Composable
fun Example() {
    var phone by remember { mutableStateOf("") }
    InnoField("[[Телефон|Phone]]", hint = if (phone.length == 9) "[[Номер полный|The number is complete]]" else "[[Девять цифр после +998|Nine digits after +998]]") {
        InnoPhoneInput(phone) { phone = it }
    }
}
