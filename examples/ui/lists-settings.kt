@Composable
fun Example() {
    var telegram by remember { mutableStateOf(true) }
    InnoCard {
        InnoCardBody(top = true) {
            InnoSettingRow("[[Уведомления в Telegram|Telegram notifications]]", description = "[[О новых заказах|About new orders]]") {
                InnoSwitch(telegram) { telegram = it }
            }
            InnoSettingRow("[[Пароль|Password]]", description = "[[Меняли в марте|Changed in March]]") {
                InnoButton("[[Сменить|Change]]", variant = InnoButtonVariant.Outline, size = InnoButtonSize.Sm) {}
            }
        }
    }
}
