private struct Order {
    let id: Int
    let name: String
    let sum: String
    let paid: Bool
}

struct Example: View {
    private let orders = [
        Order(id: 1042, name: "[[Алишер|Alisher]]", sum: "120 000", paid: true),
        Order(id: 1041, name: "[[Мадина|Madina]]", sum: "86 000", paid: false),
        Order(id: 1040, name: "[[Тимур|Timur]]", sum: "240 000", paid: true),
    ]

    var body: some View {
        InnoCard {
            InnoTable([InnoColumn("[[Заказ|Order]]"), InnoColumn("[[Клиент|Customer]]"), InnoColumn("[[Сумма|Total]]", end: true), InnoColumn("[[Оплата|Payment]]")], rows: orders.count) { row, column in
                let order = orders[row]
                switch column {
                case 0: InnoBody(String(order.id))
                case 1: InnoBody(order.name)
                case 2: InnoBody(order.sum)
                default: InnoBadge(order.paid ? "[[Оплачен|Paid]]" : "[[Ждёт|Waiting]]", tone: order.paid ? .success : .warning)
                }
            }
        }
    }
}
