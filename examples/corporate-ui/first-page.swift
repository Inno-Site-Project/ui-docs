@main
struct CompanyApp: App {
    var body: some Scene {
        WindowGroup {
            CorpTheme { HomePage() }
        }
    }
}

struct HomePage: View {
    @Environment(\.corp) private var theme

    var body: some View {
        VStack(spacing: 0) {
            CorpHeader(nav: [CorpNavItem("[[Услуги|Services]]")], actionLabel: "[[Связаться|Contact us]]") { InnoBody("[[Компания|Company]]") }
            ScrollView {
                VStack(spacing: 0) {
                    CorpHero("[[Оборудование и сервис|Equipment and service]]", description: "[[Поставляем и обслуживаем|We supply it and look after it]]", image: Image("hero")) {
                        CorpButton("[[Оставить заявку|Send a request]]", size: .lg, arrow: true, expand: true) {}
                    }
                    CorpSection {
                        CorpSectionHeader("[[Возможности|What we do]]")
                        CorpGrid {
                            CorpFeatureCard("[[Монтаж|Installation]]", text: "[[Привозим, собираем и проверяем.|We deliver, assemble and test.]]")
                            CorpFeatureCard("[[Сервис|Service]]", text: "[[Приезжаем в день обращения.|We come the day you call.]]")
                            CorpFeatureCard("[[Проекты|Projects]]", text: "[[Считаем и сдаём под ключ.|From estimate to handover.]]")
                        }
                    }
                    CorpFooter(note: "[[© 2026 Компания|© 2026 Company]]") { InnoBody("[[Компания|Company]]") }
                }
            }
        }
        .background(theme.colors.background)
    }
}
