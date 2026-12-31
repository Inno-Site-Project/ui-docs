struct Example: View {
    @State private var target: String? = "home"

    var body: some View {
        InnoSelect(selection: $target, options: [
            InnoOption("[[Главная|Home]]", value: "home", group: "[[Страницы|Pages]]"),
            InnoOption("[[О компании|About]]", value: "about", group: "[[Страницы|Pages]]"),
            InnoOption("[[Телефон|Phone]]", value: "phone", group: "[[Связь|Contact]]"),
            InnoOption("Telegram", value: "telegram", group: "[[Связь|Contact]]"),
        ])
    }
}
