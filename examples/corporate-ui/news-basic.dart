class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => CorpNews(
    items: [
      CorpNewsEntry(
        '[[Открыли новый склад|New warehouse opened]]',
        excerpt: '[[Доставляем в день заказа.|We now deliver the same day.]]',
        image: const AssetImage('assets/office.webp'),
        date: '[[12 декабря 2026|December 12, 2026]]',
        onPressed: () => open('1'),
      ),
      CorpNewsEntry(
        '[[Работаем без выходных|Open every day]]',
        image: const AssetImage('assets/work.webp'),
        date: '[[3 декабря 2026|December 3, 2026]]',
        onPressed: () => open('2'),
      ),
      CorpNewsEntry(
        '[[Как подготовить офис к переезду|Preparing an office for a move]]',
        image: const AssetImage('assets/hero.webp'),
        date: '[[20 ноября 2026|November 20, 2026]]',
        onPressed: () => open('3'),
      ),
    ],
    moreLabel: '[[Все новости|All news]]',
    onMore: () => open('news'),
  );
}
