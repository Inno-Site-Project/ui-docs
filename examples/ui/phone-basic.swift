struct Example: View {
    @State private var phone = ""

    var body: some View {
        InnoField("[[Телефон|Phone]]", hint: phone.count == 9 ? "[[Номер полный|The number is complete]]" : "[[Девять цифр после +998|Nine digits after +998]]") {
            InnoPhoneInput(text: $phone)
        }
    }
}
