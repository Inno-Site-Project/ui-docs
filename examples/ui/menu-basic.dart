class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoDropdownMenu(
    align: InnoAlign.start,
    items: [
      const InnoMenuItem.label('[[Заказ 1042|Order 1042]]'),
      InnoMenuItem('[[Изменить|Edit]]', icon: InnoIcons.pencil, shortcut: 'E', onSelected: () {}),
      InnoMenuItem('[[Дублировать|Duplicate]]', icon: InnoIcons.copy, onSelected: () {}),
      const InnoMenuItem.separator(),
      InnoMenuItem('[[Удалить|Delete]]', icon: InnoIcons.trash2, danger: true, onSelected: () {}),
    ],
    builder: (context, open) => InnoIconButton(
      InnoIcons.ellipsis,
      label: '[[Действия|Actions]]',
      variant: InnoButtonVariant.outline,
      onPressed: open,
    ),
  );
}
