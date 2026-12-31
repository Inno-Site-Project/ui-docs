struct Example: View {
    @State private var tab = "offices"

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            CorpTabs(selection: $tab, tabs: [CorpTab("[[Офисы|Offices]]", value: "offices"), CorpTab("[[Магазины|Shops]]", value: "shops")])
            CorpParagraph(tab == "offices" ? "[[Офисы от 50 до 500 мест.|Offices for 50 to 500 people.]]" : "[[Магазины и витрины.|Shops and shop windows.]]")
        }
    }
}
