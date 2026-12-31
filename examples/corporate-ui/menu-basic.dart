class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _city = '[[Ташкент|Tashkent]]';

  @override
  Widget build(BuildContext context) => CorpDropdownMenu(
    align: InnoAlign.start,
    items: [
      for (final city in const ['[[Ташкент|Tashkent]]', '[[Самарканд|Samarkand]]'])
        CorpMenuItem(city, active: city == _city, onSelected: () => setState(() => _city = city)),
      const CorpMenuItem('[[Нукус|Nukus]]', onSelected: null),
    ],
    builder: (context, open) => CorpButton(_city, variant: CorpButtonVariant.dark, onPressed: open),
  );
}
