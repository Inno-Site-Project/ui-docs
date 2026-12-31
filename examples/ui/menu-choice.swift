struct Example: View {
    @State private var archived = false
    @State private var sort = "date"

    var body: some View {
        InnoDropdownMenu([
            InnoMenuItem("[[Показывать архив|Show archived]]", checked: archived) { archived.toggle() },
            .separator,
            .label("[[Сортировка|Sort by]]"),
            InnoMenuItem("[[По дате|Date]]", checked: sort == "date") { sort = "date" },
            InnoMenuItem("[[По сумме|Total]]", checked: sort == "total") { sort = "total" },
        ], align: .start) { open in
            InnoButton("[[Вид списка|List view]]", variant: .outline, action: open)
        }
    }
}
