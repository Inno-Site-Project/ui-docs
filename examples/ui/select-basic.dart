class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String? _city = 'tashkent';

  @override
  Widget build(BuildContext context) => InnoField(
    label: '[[Город|City]]',
    child: InnoSelect(
      value: _city,
      onChanged: (v) => setState(() => _city = v),
      options: const [
        InnoOption('tashkent', '[[Ташкент|Tashkent]]'),
        InnoOption('samarkand', '[[Самарканд|Samarkand]]'),
        InnoOption('bukhara', '[[Бухара|Bukhara]]'),
        InnoOption('nukus', '[[Нукус, скоро|Nukus, soon]]', enabled: false),
      ],
    ),
  );
}
