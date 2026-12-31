@main
struct ShopApp: App {
    var body: some Scene {
        WindowGroup {
            InnoTheme { OrdersView() }
        }
    }
}

struct OrdersView: View {
    @Environment(\.inno) private var theme
    @Environment(\.innoToast) private var toast

    var body: some View {
        ScrollView {
            InnoCard {
                InnoCardHeader("[[Заказы|Orders]]", description: "[[За сегодня|Today]]")
                InnoCardBody { InnoButton("[[Создать заказ|Create an order]]") { toast.show("[[Заказ создан|Order created]]") } }
            }
            .padding(16)
        }
        .background(theme.colors.background)
    }
}
