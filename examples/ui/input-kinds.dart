class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 16,
    children: [
      InnoSearchInput(placeholder: '[[Найти заказ|Find an order]]'),
      InnoInputGroup(prefix: 'https://', suffix: '.on-inno.site', initialValue: 'cafe'),
      InnoPasswordInput(),
    ],
  );
}
