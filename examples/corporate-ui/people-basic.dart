class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const CorpGrid(
    columns: 2,
    children: [
      CorpPersonCard('[[Алишер Каримов|Alisher Karimov]]', role: '[[Инженер|Engineer]]'),
      CorpQuoteCard(
        '[[Мастер приехал в тот же день.|The technician came the same day.]]',
        name: '[[Мадина Юсупова|Madina Yusupova]]',
        role: '[[Управляющая кафе|Cafe manager]]',
        rating: 5,
      ),
    ],
  );
}
