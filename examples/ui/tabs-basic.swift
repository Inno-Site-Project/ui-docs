struct Example: View {
    @State private var tab = "new"

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            InnoTabs(selection: $tab, tabs: [
                InnoTab("[[Новые|New]]", value: "new", count: 3),
                InnoTab("[[Выполненные|Completed]]", value: "done", count: 18),
                InnoTab("[[Отменённые|Cancelled]]", value: "cancelled"),
            ])
            InnoCard {
                InnoCardBody(top: true) {
                    switch tab {
                    case "new": InnoBody("[[Три заказа ждут ответа.|Three orders need a reply.]]")
                    case "done": InnoBody("[[Все доставлены.|All delivered.]]")
                    default: InnoBody("[[Отмен нет.|No cancellations.]]")
                    }
                }
            }
        }
    }
}
