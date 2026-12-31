private class Order(val id: Int, val name: String, val sum: String, val paid: Boolean)

@Composable
fun Example() {
    val orders = listOf(Order(1042, "[[Алишер|Alisher]]", "120 000", true), Order(1041, "[[Мадина|Madina]]", "86 000", false), Order(1040, "[[Тимур|Timur]]", "240 000", true))
    val columns = listOf(InnoColumn("[[Заказ|Order]]"), InnoColumn("[[Клиент|Customer]]"), InnoColumn("[[Сумма|Total]]", end = true), InnoColumn("[[Оплата|Payment]]"))
    InnoCard {
        InnoTable(columns, rows = orders.size) { row, column ->
            val order = orders[row]
            when (column) {
                0 -> InnoBody("${order.id}")
                1 -> InnoBody(order.name)
                2 -> InnoBody(order.sum)
                else -> if (order.paid) InnoBadge("[[Оплачен|Paid]]", tone = InnoTone.Success) else InnoBadge("[[Ждёт|Waiting]]", tone = InnoTone.Warning)
            }
        }
    }
}
