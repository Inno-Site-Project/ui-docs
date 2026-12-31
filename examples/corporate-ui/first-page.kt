class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            CorpTheme {
                CorpToastProvider { Page() }
            }
        }
    }
}

@Composable
fun Page() {
    Column(Modifier.fillMaxSize().background(CorpTheme.colors.background)) {
        CorpHeader({ InnoBody("[[Компания|Company]]") }, nav = listOf(CorpNavItem("[[Услуги|Services]]") {}), actionLabel = "[[Связаться|Contact us]]", onAction = {})
        Column(Modifier.verticalScroll(rememberScrollState())) {
            CorpHero("[[Оборудование и сервис|Equipment and service]]", description = "[[Поставляем и обслуживаем|We supply it and look after it]]", image = painterResource(R.drawable.hero)) {
                CorpButton("[[Оставить заявку|Send a request]]", size = CorpButtonSize.Lg, arrow = true, expand = true) {}
            }
            CorpSection {
                Column {
                    CorpSectionHeader("[[Возможности|What we do]]")
                    CorpGrid {
                        CorpFeatureCard("[[Монтаж|Installation]]", text = "[[Привозим, собираем и проверяем.|We deliver, assemble and test.]]")
                        CorpFeatureCard("[[Сервис|Service]]", text = "[[Приезжаем в день обращения.|We come the day you call.]]")
                        CorpFeatureCard("[[Проекты|Projects]]", text = "[[Считаем и сдаём под ключ.|From estimate to handover.]]")
                    }
                }
            }
            CorpFooter(note = "[[© 2026 Компания|© 2026 Company]]") { InnoBody("[[Компания|Company]]") }
        }
    }
}
