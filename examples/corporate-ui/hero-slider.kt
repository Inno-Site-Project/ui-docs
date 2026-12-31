@Composable
fun Example() {
    CorpHeroSlider(count = 2, height = 480.dp, interval = 6000) { i ->
        if (i == 0) {
            CorpHero("[[Сервис рядом с вами|Service near you]]", image = painterResource(R.drawable.office)) { CorpButton("[[Вызвать мастера|Call a technician]]", arrow = true, expand = true) {} }
        } else {
            CorpHero("[[Делаем сами|We do it ourselves]]", image = painterResource(R.drawable.work)) { CorpButton("[[О компании|About us]]", arrow = true, expand = true) {} }
        }
    }
}
