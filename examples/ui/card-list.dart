class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [
      InnoCardHeader(
        '[[Сайты|Sites]]',
        action: InnoArrowLink('[[Все|All]]', onPressed: () => open('all')),
      ),
      InnoCardList(
        children: [
          InnoCardRow(
            onPressed: () => open('cafe'),
            children: const [
              Expanded(
                child: InnoTwo(
                  '[[Кофейня|Coffee shop]]',
                  sub: 'cafe.on-inno.site',
                  lead: InnoTile(name: '[[Кофейня|Coffee]]'),
                ),
              ),
              InnoBadge('[[Открыт|Live]]', tone: InnoTone.success),
            ],
          ),
          InnoCardRow(
            onPressed: () => open('school'),
            children: const [
              Expanded(
                child: InnoTwo(
                  '[[Школа танцев|Dance school]]',
                  sub: 'dance.on-inno.site',
                  lead: InnoTile(name: '[[Школа|School]]'),
                ),
              ),
              InnoBadge('[[Черновик|Draft]]'),
            ],
          ),
        ],
      ),
    ],
  );
}
