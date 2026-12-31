struct Example: View {
    let open: (String) -> Void

    var body: some View {
        CorpSection(tone: .surface) {
            CorpSectionHeader("[[Услуги|Services]]", description: "[[Всё для офиса и магазина|Everything for offices and shops]]", linkLabel: "[[Все услуги|All services]]", onLink: { open("services") })
            CorpGrid(columns: 2) {
                CorpPanel(action: { open("supply") }) { CorpParagraph("[[Поставка|Supply]]") }
                CorpPanel(action: { open("support") }) { CorpParagraph("[[Обслуживание|Maintenance]]") }
            }
        }
    }
}
