struct Example: View {
    var body: some View {
        CorpHero("[[Оборудование и сервис|Equipment and service]]", description: "[[Один договор и один менеджер.|One contract, one manager.]]", image: Image("hero")) {
            CorpButton("[[Оставить заявку|Send a request]]", size: .lg, arrow: true, expand: true) {}
            CorpButton("[[Решения|Solutions]]", variant: .dark, size: .lg, arrow: true, expand: true) {}
        }
    }
}
