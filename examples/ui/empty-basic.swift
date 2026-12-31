struct Example: View {
    var body: some View {
        InnoEmptyState("[[Заказов пока нет|No orders yet]]", description: "[[Первый заказ появится здесь, как только его оформят на сайте.|The first order shows up here as soon as someone places it.]]") {
            InnoButton("[[Открыть сайт|Open the site]]") {}
        }
    }
}
