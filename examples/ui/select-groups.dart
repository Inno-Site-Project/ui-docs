class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String? _target = 'home';

  @override
  Widget build(BuildContext context) => InnoSelect(
    value: _target,
    onChanged: (v) => setState(() => _target = v),
    options: const [
      InnoOption('home', '[[Главная|Home]]', group: '[[Страницы|Pages]]'),
      InnoOption('about', '[[О компании|About]]', group: '[[Страницы|Pages]]'),
      InnoOption('phone', '[[Телефон|Phone]]', group: '[[Связь|Contact]]'),
      InnoOption('telegram', 'Telegram', group: '[[Связь|Contact]]'),
    ],
  );
}
