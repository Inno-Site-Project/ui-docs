@Composable
fun Example(openAbout: () -> Unit) {
    InnoContainer {
        Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
            InnoSectionHeader("[[О нас|About us]]", description = "[[Жарим кофе с 2019 года|Roasting coffee since 2019]]", linkLabel = "[[Подробнее|Learn more]]", onLink = openAbout)
            InnoBody("[[Зерно привозим сами и обжариваем каждую неделю.|We import the beans ourselves and roast every week.]]")
            InnoCheckList(listOf("[[Свежая обжарка|Fresh roast]]", "[[Доставка по городу|City delivery]]"))
        }
    }
}
