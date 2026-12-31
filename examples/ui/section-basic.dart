class Example extends StatelessWidget {
  const Example({super.key, required this.openAbout});
  final VoidCallback openAbout;

  @override
  Widget build(BuildContext context) => InnoContainer(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 16,
      children: [
        InnoSectionHeader(
          '[[О нас|About us]]',
          description: '[[Жарим кофе с 2019 года|Roasting coffee since 2019]]',
          linkLabel: '[[Подробнее|Learn more]]',
          onLink: openAbout,
        ),
        const Text(
          '[[Зерно привозим сами и обжариваем каждую неделю.|We import the beans ourselves and roast every week.]]',
        ),
        const InnoCheckList(
          items: ['[[Свежая обжарка|Fresh roast]]', '[[Доставка по городу|City delivery]]'],
        ),
      ],
    ),
  );
}
