struct Example: View {
    @State private var price = 200.0...700.0

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            InnoRangeSlider(value: $price, in: 0...1000, step: 50, label: "[[Цена|Price]]")
            InnoBody("[[Цена, тыс. сум|Price, thousand UZS]]: \(Int(price.lowerBound)) – \(Int(price.upperBound))")
        }
    }
}
