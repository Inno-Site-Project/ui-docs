@Composable
fun Example() {
    var archived by remember { mutableStateOf(false) }
    var sort by remember { mutableStateOf("date") }
    InnoDropdownMenu(
        listOf(
            InnoMenuItem("[[Показывать архив|Show archived]]", checked = archived) { archived = !archived },
            InnoMenuSeparator,
            InnoMenuLabel("[[Сортировка|Sort by]]"),
            InnoMenuItem("[[По дате|Date]]", checked = sort == "date") { sort = "date" },
            InnoMenuItem("[[По сумме|Total]]", checked = sort == "total") { sort = "total" },
        ),
        align = InnoAlign.Start,
    ) { open ->
        InnoButton("[[Вид списка|List view]]", variant = InnoButtonVariant.Outline, onClick = open)
    }
}
