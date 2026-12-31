@Composable
fun Example() {
    InnoDropdownMenu(
        listOf(
            InnoMenuLabel("[[Заказ 1042|Order 1042]]"),
            InnoMenuItem("[[Изменить|Edit]]", icon = InnoIcons.Pencil, shortcut = "E") {},
            InnoMenuItem("[[Дублировать|Duplicate]]", icon = InnoIcons.Copy) {},
            InnoMenuSeparator,
            InnoMenuItem("[[Удалить|Delete]]", icon = InnoIcons.Trash2, danger = true) {},
        ),
        align = InnoAlign.Start,
    ) { open ->
        InnoIconButton(InnoIcons.Ellipsis, "[[Действия|Actions]]", variant = InnoButtonVariant.Outline, onClick = open)
    }
}
