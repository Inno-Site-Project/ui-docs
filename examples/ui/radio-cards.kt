@Composable
fun Example() {
    var plan by remember { mutableStateOf("start") }
    InnoRadioGroup(plan, { plan = it }) {
        InnoRadioCard("start") { InnoTwo("Start", sub = "[[Один сайт и свой домен|One site and your own domain]]") }
        InnoRadioCard("business") { InnoTwo("Business", sub = "[[Пять сайтов и магазин|Five sites and a shop]]") }
    }
}
