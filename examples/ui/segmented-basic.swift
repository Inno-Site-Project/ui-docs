struct Example: View {
    @State private var view = "day"

    var body: some View {
        InnoSegmented(selection: $view, options: [
            InnoSegment("[[День|Day]]", value: "day"),
            InnoSegment("[[Месяц|Month]]", value: "month", icon: .calendarDays),
        ])
    }
}
