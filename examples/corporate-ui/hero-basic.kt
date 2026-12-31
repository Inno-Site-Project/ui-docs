@Composable
fun Example() {
    CorpHero("[[Оборудование и сервис|Equipment and service]]", description = "[[Один договор и один менеджер.|One contract, one manager.]]", image = painterResource(R.drawable.hero)) {
        CorpButton("[[Оставить заявку|Send a request]]", size = CorpButtonSize.Lg, arrow = true, expand = true) {}
        CorpButton("[[Решения|Solutions]]", variant = CorpButtonVariant.Dark, size = CorpButtonSize.Lg, arrow = true, expand = true) {}
    }
}
