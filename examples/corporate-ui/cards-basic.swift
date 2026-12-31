struct Example: View {
    let open: (String) -> Void

    var body: some View {
        VStack(spacing: 16) {
            CorpGrid(columns: 2) {
                CorpStat("1 200+", label: "[[объектов сдано|projects completed]]", icon: .building2)
                CorpStat("[[3 года|3 years]]", label: "[[гарантия на монтаж|installation warranty]]", icon: .shieldCheck)
            }
            CorpGrid(columns: 2) {
                CorpCard("[[Офисы|Offices]]", description: "[[От 50 до 500 мест.|From 50 to 500 seats.]]", image: Image("office"), action: { open("office") })
                CorpCard("[[Мастерские|Workshops]]", description: "[[С вентиляцией и светом.|With ventilation and lighting.]]", image: Image("work"), action: { open("workshop") })
            }
        }
    }
}
