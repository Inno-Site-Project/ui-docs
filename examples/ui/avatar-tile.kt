@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoTwo("[[Кофейня|Coffee shop]]", sub = "cafe.on-inno.site", lead = { InnoTile("[[Кофейня|Coffee]]") })
        InnoTwo("[[Магазин|Shop]]", sub = "[[48 товаров|48 products]]", lead = { InnoTile("[[Магазин|Shop]]", icon = InnoIcons.Store) })
    }
}
