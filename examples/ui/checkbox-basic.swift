struct Example: View {
    @State private var receipt = true
    @State private var keep = false

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            InnoCheckbox(isOn: $receipt, label: "[[Присылать чек|Send me a receipt]]", description: "[[На почту после оплаты|By e-mail after payment]]")
            InnoCheckbox(isOn: $keep, label: "[[Запомнить меня|Remember me]]")
            InnoCheckbox(isOn: .constant(false), label: "[[Недоступно|Disabled]]").disabled(true)
        }
    }
}
