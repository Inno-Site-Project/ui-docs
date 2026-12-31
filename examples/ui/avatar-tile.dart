class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 16,
    children: [
      InnoTwo(
        '[[Кофейня|Coffee shop]]',
        sub: 'cafe.on-inno.site',
        lead: InnoTile(name: '[[Кофейня|Coffee]]'),
      ),
      InnoTwo(
        '[[Магазин|Shop]]',
        sub: '[[48 товаров|48 products]]',
        lead: InnoTile(icon: InnoIcons.store),
      ),
    ],
  );
}
