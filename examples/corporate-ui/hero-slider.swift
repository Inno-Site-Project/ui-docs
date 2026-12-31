struct Example: View {
    var body: some View {
        CorpHeroSlider(count: 2, height: 480, interval: 6) { i in
            if i == 0 {
                CorpHero("[[Сервис рядом с вами|Service near you]]", image: Image("office")) { CorpButton("[[Вызвать мастера|Call a technician]]", arrow: true, expand: true) {} }
            } else {
                CorpHero("[[Делаем сами|We do it ourselves]]", image: Image("work")) { CorpButton("[[О компании|About us]]", arrow: true, expand: true) {} }
            }
        }
    }
}
