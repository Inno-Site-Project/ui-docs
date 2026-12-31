struct Example: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            InnoTwo("[[Кофейня|Coffee shop]]", sub: "cafe.on-inno.site") { InnoTile("[[Кофейня|Coffee]]") }
            InnoTwo("[[Магазин|Shop]]", sub: "[[48 товаров|48 products]]") { InnoTile("[[Магазин|Shop]]", icon: .store) }
        }
    }
}
