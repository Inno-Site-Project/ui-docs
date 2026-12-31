struct Example: View {
    private let rows = [
        ["[[Осмотр|Inspection]]", "[[1 день|1 day]]", "[[Бесплатно|Free]]"],
        ["[[Монтаж|Installation]]", "[[3 дня|3 days]]", "[[от 900 000 сум|from 900,000 UZS]]"],
    ]

    var body: some View {
        CorpTable(["[[Услуга|Service]]", "[[Срок|Time]]", "[[Цена|Price]]"], rows: rows.count) { row, column in
            InnoBody(rows[row][column])
        }
    }
}
