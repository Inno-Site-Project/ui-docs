class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const CorpTable(
    columns: ['[[Услуга|Service]]', '[[Срок|Time]]', '[[Цена|Price]]'],
    rows: [
      [Text('[[Осмотр|Inspection]]'), Text('[[1 день|1 day]]'), Text('[[Бесплатно|Free]]')],
      [
        Text('[[Монтаж|Installation]]'),
        Text('[[3 дня|3 days]]'),
        Text('[[от 900 000 сум|from 900,000 UZS]]'),
      ],
    ],
  );
}
