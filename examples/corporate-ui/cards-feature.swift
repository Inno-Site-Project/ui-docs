struct Example: View {
    var body: some View {
        CorpGrid(columns: 2) {
            CorpFeatureCard("[[Подбор техники|Choosing equipment]]", icon: .settings, text: "[[Предлагаем два или три варианта с ценой.|We offer two or three options with prices.]]") {
                CorpParagraph("[[Выезжаем на объект, снимаем размеры и считаем нагрузку.|We visit the site, measure it and calculate the load.]]")
            }
            CorpFeatureCard("[[Поддержка|Support]]", icon: .phone, text: "[[Отвечаем каждый день.|We answer every day.]]")
        }
    }
}
