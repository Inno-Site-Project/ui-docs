struct Example: View {
    @State private var telegram = true

    var body: some View {
        InnoCard {
            InnoCardBody(top: true) {
                InnoSettingRow("[[Уведомления в Telegram|Telegram notifications]]", description: "[[О новых заказах|About new orders]]") {
                    InnoSwitch(isOn: $telegram)
                }
                InnoSettingRow("[[Пароль|Password]]", description: "[[Меняли в марте|Changed in March]]") {
                    InnoButton("[[Сменить|Change]]", variant: .outline, size: .sm) {}
                }
            }
        }
    }
}
