class Example extends StatelessWidget {
  const Example({super.key, required this.openPrice});
  final VoidCallback openPrice;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 16,
    children: [
      const InnoStatTile(
        value: '1 200+',
        label: '[[заказов в месяц|orders a month]]',
        icon: InnoIcons.shoppingBag,
      ),
      const InnoQuote(
        '[[Делаем просто и вовремя.|Simple and on time.]]',
        author: '[[Основатель|Founder]]',
      ),
      const InnoCheckList(
        items: [
          '[[Гарантия три года|Three-year warranty]]',
          '[[Оплата после монтажа|Pay after installation]]',
        ],
      ),
      InnoFileLink('[[Прайс.pdf|Price list.pdf]]', size: 482000, onPressed: openPrice),
    ],
  );
}
