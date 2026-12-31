class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 16,
    children: [
      InnoPersonCard('[[Мадина Юсупова|Madina Yusupova]]', role: '[[Управляющая|Manager]]'),
      InnoReviewCard(
        '[[Заказ привезли за час.|The order arrived within an hour.]]',
        author: '[[Алишер Каримов|Alisher Karimov]]',
        role: '[[Клиент|Customer]]',
        rating: 5,
      ),
      InnoLogoTile('[[Партнёр|Partner]]'),
    ],
  );
}
