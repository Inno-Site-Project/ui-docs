struct Example: View {
    @State private var name = ""
    @State private var mail = "info@"
    @State private var note = ""

    var body: some View {
        VStack(spacing: 20) {
            InnoField("[[Название|Name]]", hint: "[[Видно клиентам|Visible to customers]]") {
                InnoInput(text: $name, placeholder: "[[Кофейня на углу|Corner coffee shop]]")
            }
            InnoField("E-mail", error: "[[Проверьте адрес|Check the address]]") {
                InnoInput(text: $mail, keyboard: .email)
            }
            InnoField("[[Комментарий|Comment]]", optional: true) { InnoTextarea(text: $note) }
        }
    }
}
