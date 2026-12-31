class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const InnoStepper(
    steps: ['[[Компания|Company]]', '[[Логотип|Logo]]', '[[Сотрудники|Team]]', '[[Готово|Done]]'],
    current: 1,
  );
}
