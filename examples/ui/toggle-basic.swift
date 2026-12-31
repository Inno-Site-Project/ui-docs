struct Example: View {
    @State private var starred = true
    @State private var alerts = false

    var body: some View {
        HStack(spacing: 4) {
            InnoToggle(isOn: $starred, icon: .star, label: "[[Избранное|Favourite]]")
            InnoToggle(isOn: $alerts, icon: .bell, label: "[[Уведомления|Notifications]]")
        }
    }
}
