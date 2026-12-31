struct Example: View {
    @State private var day = InnoDate(2026, 12, 20)
    @State private var opens: InnoTime? = InnoTime(9, 0)
    @State private var publish: InnoDateTime?

    var body: some View {
        VStack(spacing: 16) {
            InnoField("[[День доставки|Delivery day]]") { InnoDatePicker(selection: $day, min: InnoDate(2026, 12, 15)) }
            InnoField("[[Открытие|Opening time]]") { InnoTimePicker(selection: $opens, step: 15) }
            InnoField("[[Публикация|Publish at]]") { InnoDateTimePicker(selection: $publish) }
        }
    }
}
