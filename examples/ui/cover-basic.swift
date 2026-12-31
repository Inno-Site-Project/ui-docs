struct Example: View {
    var body: some View {
        InnoCover("[[Соберите сайт за вечер|Build a site in an evening]]", description: "[[Выберите шаблон и впишите свои тексты.|Pick a template and add your own words.]]") {
            InnoButton("[[Начать|Get started]]", variant: .dark) {}
        }
    }
}
