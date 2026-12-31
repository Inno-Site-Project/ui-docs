class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String? _store;

  @override
  Widget build(BuildContext context) => InnoCombobox(
    value: _store,
    placeholder: '[[Выберите склад|Choose a warehouse]]',
    onChanged: (v) => setState(() => _store = v),
    options: const [
      InnoOption('t1', '[[Ташкент, Чиланзар|Tashkent, Chilanzar]]', hint: 'T1'),
      InnoOption('t2', '[[Ташкент, Сергели|Tashkent, Sergeli]]', hint: 'T2'),
      InnoOption('s1', '[[Самарканд|Samarkand]]', hint: 'S1'),
      InnoOption('b1', '[[Бухара|Bukhara]]', hint: 'B1', enabled: false),
    ],
  );
}
