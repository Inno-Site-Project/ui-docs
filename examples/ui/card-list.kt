@Composable
fun Example(open: (String) -> Unit) {
    InnoCard {
        InnoCardHeader("[[Сайты|Sites]]", action = { InnoArrowLink("[[Все|All]]") { open("all") } })
        InnoCardList {
            InnoCardRow(onClick = { open("cafe") }) {
                InnoTwo("[[Кофейня|Coffee shop]]", Modifier.weight(1f), sub = "cafe.on-inno.site", lead = { InnoTile("[[Кофейня|Coffee]]") })
                InnoBadge("[[Открыт|Live]]", tone = InnoTone.Success)
            }
            InnoCardRow(onClick = { open("school") }) {
                InnoTwo("[[Школа танцев|Dance school]]", Modifier.weight(1f), sub = "dance.on-inno.site", lead = { InnoTile("[[Школа|School]]") })
                InnoBadge("[[Черновик|Draft]]")
            }
        }
    }
}
