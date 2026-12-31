struct Example: View {
    let open: (String) -> Void

    var body: some View {
        InnoCard {
            InnoCardHeader("[[Сайты|Sites]]") { InnoArrowLink("[[Все|All]]") { open("all") } }
            InnoCardList {
                InnoCardRow(action: { open("cafe") }) {
                    InnoTwo("[[Кофейня|Coffee shop]]", sub: "cafe.on-inno.site") { InnoTile("[[Кофейня|Coffee]]") }
                    Spacer()
                    InnoBadge("[[Открыт|Live]]", tone: .success)
                }
                InnoCardRow(action: { open("school") }) {
                    InnoTwo("[[Школа танцев|Dance school]]", sub: "dance.on-inno.site") { InnoTile("[[Школа|School]]") }
                    Spacer()
                    InnoBadge("[[Черновик|Draft]]")
                }
            }
        }
    }
}
