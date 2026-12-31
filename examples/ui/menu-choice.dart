class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _archived = false;
  String _sort = 'date';

  @override
  Widget build(BuildContext context) => InnoDropdownMenu(
    align: InnoAlign.start,
    items: [
      InnoMenuItem(
        '[[Показывать архив|Show archived]]',
        checked: _archived,
        onSelected: () => setState(() => _archived = !_archived),
      ),
      const InnoMenuItem.separator(),
      const InnoMenuItem.label('[[Сортировка|Sort by]]'),
      InnoMenuItem(
        '[[По дате|Date]]',
        checked: _sort == 'date',
        onSelected: () => setState(() => _sort = 'date'),
      ),
      InnoMenuItem(
        '[[По сумме|Total]]',
        checked: _sort == 'total',
        onSelected: () => setState(() => _sort = 'total'),
      ),
    ],
    builder: (context, open) =>
        InnoButton('[[Вид списка|List view]]', variant: InnoButtonVariant.outline, onPressed: open),
  );
}
