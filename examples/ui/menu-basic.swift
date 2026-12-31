struct Example: View {
    var body: some View {
        InnoDropdownMenu([
            .label("[[Заказ 1042|Order 1042]]"),
            InnoMenuItem("[[Изменить|Edit]]", icon: .pencil, shortcut: "E") {},
            InnoMenuItem("[[Дублировать|Duplicate]]", icon: .copy) {},
            .separator,
            InnoMenuItem("[[Удалить|Delete]]", icon: .trash2, danger: true) {},
        ], align: .start) { open in
            InnoIconButton(.ellipsis, label: "[[Действия|Actions]]", variant: .outline, action: open)
        }
    }
}
