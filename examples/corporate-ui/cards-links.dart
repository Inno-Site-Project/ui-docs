class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => CorpLinkCards(
    columns: 2,
    children: [
      CorpLinkCard(
        '[[Обслуживание по договору|Maintenance contract]]',
        label: '[[Услуга|Service]]',
        image: const AssetImage('assets/hero.webp'),
        onPressed: () => open('contract'),
      ),
      CorpLinkCard(
        '[[Как выбрать оборудование|How to choose equipment]]',
        label: '[[Статья|Article]]',
        image: const AssetImage('assets/office.webp'),
        onPressed: () => open('guide'),
      ),
      CorpLinkCard(
        '[[Офис на 200 мест|An office for 200 people]]',
        label: '[[Проект|Project]]',
        onPressed: () => open('project'),
      ),
      CorpLinkCard(
        '[[Инженер сервиса|Service engineer]]',
        label: '[[Вакансия|Job]]',
        onPressed: () => open('job'),
      ),
    ],
  );
}
