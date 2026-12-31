class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String? _plan = 'start';

  @override
  Widget build(BuildContext context) => InnoRadioGroup(
    value: _plan,
    onChanged: (v) => setState(() => _plan = v),
    children: const [
      InnoRadioCard(
        value: 'start',
        child: InnoTwo('Start', sub: '[[Один сайт и свой домен|One site and your own domain]]'),
      ),
      InnoRadioCard(
        value: 'business',
        child: InnoTwo('Business', sub: '[[Пять сайтов и магазин|Five sites and a shop]]'),
      ),
    ],
  );
}
