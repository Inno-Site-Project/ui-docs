struct Example: View {
    @State private var day = InnoDate(2026, 12, 20)

    var body: some View {
        InnoCard { InnoCalendar(selection: $day) }
    }
}
