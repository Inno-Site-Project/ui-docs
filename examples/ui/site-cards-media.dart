class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => Column(
    spacing: 16,
    children: [
      InnoMediaCard(
        '[[Новый офис|New office]]',
        description: '[[Переехали ближе к метро.|We moved closer to the metro.]]',
        image: const AssetImage('assets/office.webp'),
        onPressed: () => open('office'),
      ),
      InnoNewsCard(
        '[[Работаем без выходных|Open every day]]',
        excerpt: '[[Теперь и в воскресенье с 10:00.|Now on Sundays too, from 10:00.]]',
        image: const AssetImage('assets/work.webp'),
        date: '[[12 декабря 2026|December 12, 2026]]',
        onPressed: () => open('news'),
      ),
    ],
  );
}
