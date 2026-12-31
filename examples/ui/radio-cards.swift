struct Example: View {
    @State private var plan = "start"

    var body: some View {
        InnoRadioGroup(selection: $plan) {
            InnoRadioCard(value: "start") { InnoTwo("Start", sub: "[[Один сайт и свой домен|One site and your own domain]]") }
            InnoRadioCard(value: "business") { InnoTwo("Business", sub: "[[Пять сайтов и магазин|Five sites and a shop]]") }
        }
    }
}
