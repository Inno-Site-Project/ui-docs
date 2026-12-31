class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => CorpGrid(
    columns: 2,
    children: [
      CorpFeatureCard(
        '[[Подбор техники|Choosing equipment]]',
        icon: InnoIcons.settings,
        text:
            '[[Предлагаем два или три варианта с ценой.|We offer two or three options with prices.]]',
        details: (context) => const CorpParagraph(
          '[[Выезжаем на объект, снимаем размеры и считаем нагрузку.|We visit the site, measure it and calculate the load.]]',
        ),
      ),
      const CorpFeatureCard(
        '[[Поддержка|Support]]',
        icon: InnoIcons.phone,
        text: '[[Отвечаем каждый день.|We answer every day.]]',
      ),
    ],
  );
}
