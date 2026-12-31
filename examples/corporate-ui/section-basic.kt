@Composable
fun Example(open: (String) -> Unit) {
    CorpSection(tone = CorpSectionTone.Surface) {
        Column {
            CorpSectionHeader("[[Услуги|Services]]", description = "[[Всё для офиса и магазина|Everything for offices and shops]]", linkLabel = "[[Все услуги|All services]]", onLink = { open("services") })
            CorpGrid(columns = 2) {
                CorpPanel(onClick = { open("supply") }) { CorpParagraph("[[Поставка|Supply]]") }
                CorpPanel(onClick = { open("support") }) { CorpParagraph("[[Обслуживание|Maintenance]]") }
            }
        }
    }
}
