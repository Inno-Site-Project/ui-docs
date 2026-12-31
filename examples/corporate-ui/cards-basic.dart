class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => Column(
    spacing: 16,
    children: [
      const CorpGrid(
        columns: 2,
        children: [
          CorpStat(
            value: '1 200+',
            label: '[[объектов сдано|projects completed]]',
            icon: InnoIcons.building2,
          ),
          CorpStat(
            value: '[[3 года|3 years]]',
            label: '[[гарантия на монтаж|installation warranty]]',
            icon: InnoIcons.shieldCheck,
          ),
        ],
      ),
      CorpGrid(
        columns: 2,
        children: [
          CorpCard(
            '[[Офисы|Offices]]',
            description: '[[От 50 до 500 мест.|From 50 to 500 seats.]]',
            image: const AssetImage('assets/office.webp'),
            onPressed: () => open('office'),
          ),
          CorpCard(
            '[[Мастерские|Workshops]]',
            description: '[[С вентиляцией и светом.|With ventilation and lighting.]]',
            image: const AssetImage('assets/work.webp'),
            onPressed: () => open('workshop'),
          ),
        ],
      ),
    ],
  );
}
