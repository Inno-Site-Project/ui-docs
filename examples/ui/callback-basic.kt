@Composable
fun Example(send: suspend (name: String, phone: String) -> Unit) {
    InnoCard {
        InnoCardBody(top = true) {
            InnoCallbackForm(title = "[[Перезвоним за час|We call back within an hour]]") { name, phone -> send(name, phone) }
        }
    }
}
