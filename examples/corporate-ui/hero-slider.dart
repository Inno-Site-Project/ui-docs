class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => CorpHeroSlider(
    height: 480,
    interval: const Duration(seconds: 6),
    children: [
      CorpHero(
        '[[Сервис рядом с вами|Service near you]]',
        image: const AssetImage('assets/office.webp'),
        actions: [
          CorpButton(
            '[[Вызвать мастера|Call a technician]]',
            arrow: true,
            expand: true,
            onPressed: () {},
          ),
        ],
      ),
      CorpHero(
        '[[Делаем сами|We do it ourselves]]',
        image: const AssetImage('assets/work.webp'),
        actions: [
          CorpButton('[[О компании|About us]]', arrow: true, expand: true, onPressed: () {}),
        ],
      ),
    ],
  );
}
