@Composable
fun Example(open: (String) -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        CorpGrid(columns = 2) {
            CorpStat("1 200+", "[[объектов сдано|projects completed]]", icon = InnoIcons.Building2)
            CorpStat("[[3 года|3 years]]", "[[гарантия на монтаж|installation warranty]]", icon = InnoIcons.ShieldCheck)
        }
        CorpGrid(columns = 2) {
            CorpCard("[[Офисы|Offices]]", description = "[[От 50 до 500 мест.|From 50 to 500 seats.]]", image = painterResource(R.drawable.office), onClick = { open("office") })
            CorpCard("[[Мастерские|Workshops]]", description = "[[С вентиляцией и светом.|With ventilation and lighting.]]", image = painterResource(R.drawable.work), onClick = { open("workshop") })
        }
    }
}
