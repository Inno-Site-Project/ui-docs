class Example extends StatelessWidget {
  const Example({super.key, required this.openAbout});
  final VoidCallback openAbout;

  @override
  Widget build(BuildContext context) => CorpShowcase(
    '[[Делаем сами, отвечаем сами|Our work, our responsibility]]',
    image: const AssetImage('assets/work.webp'),
    eyebrow: '[[О нас|About us]]',
    description:
        '[[Своя бригада, свой склад и своя сервисная служба.|Our own crew, warehouse and service team.]]',
    actionLabel: '[[О компании|About the company]]',
    onAction: openAbout,
  );
}
