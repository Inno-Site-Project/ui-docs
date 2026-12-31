class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 16,
    children: [
      Row(spacing: 8, children: [Text('[[Поиск|Search]]'), InnoKbd('Ctrl K')]),
      InnoSeparator(),
      Row(spacing: 8, children: [Text('[[Сохранить|Save]]'), InnoKbd('Ctrl S')]),
    ],
  );
}
