struct Example: View {
    @State private var way = "courier"

    var body: some View {
        InnoRadioGroup(selection: $way) {
            InnoRadioItem("[[Курьер|Courier]]", value: "courier", description: "[[Завтра, 25 000 сум|Tomorrow, 25,000 UZS]]")
            InnoRadioItem("[[Самовывоз|Pickup]]", value: "pickup", description: "[[Сегодня, бесплатно|Today, free]]")
        }
    }
}
