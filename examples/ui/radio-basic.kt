@Composable
fun Example() {
    var way by remember { mutableStateOf("courier") }
    InnoRadioGroup(way, { way = it }) {
        InnoRadioItem("courier", "[[Курьер|Courier]]", description = "[[Завтра, 25 000 сум|Tomorrow, 25,000 UZS]]")
        InnoRadioItem("pickup", "[[Самовывоз|Pickup]]", description = "[[Сегодня, бесплатно|Today, free]]")
    }
}
