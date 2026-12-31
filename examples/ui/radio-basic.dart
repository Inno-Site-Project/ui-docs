class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String? _way = 'courier';

  @override
  Widget build(BuildContext context) => InnoRadioGroup(
    value: _way,
    onChanged: (v) => setState(() => _way = v),
    children: const [
      InnoRadioItem(
        value: 'courier',
        label: '[[Курьер|Courier]]',
        description: '[[Завтра, 25 000 сум|Tomorrow, 25,000 UZS]]',
      ),
      InnoRadioItem(
        value: 'pickup',
        label: '[[Самовывоз|Pickup]]',
        description: '[[Сегодня, бесплатно|Today, free]]',
      ),
    ],
  );
}
