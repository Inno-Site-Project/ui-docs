struct Example: View {
    @State private var on = true

    var body: some View {
        HStack(spacing: 12) {
            InnoSwitch(isOn: $on, label: "[[Сайт виден всем|The site is public]]")
            InnoLabel(on ? "[[Сайт виден всем|The site is public]]" : "[[Сайт скрыт|The site is hidden]]")
        }
    }
}
