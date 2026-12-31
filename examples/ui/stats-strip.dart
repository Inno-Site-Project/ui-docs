class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const InnoStatStrip(
    children: [
      InnoStatCard(
        label: '[[Посещения|Visits]]',
        value: '1 284',
        delta: '12%',
        spark: [3, 5, 4, 8, 7, 9, 12],
      ),
      InnoStatCard(label: '[[Заказы|Orders]]', value: '86', delta: '4%', up: false),
      InnoStatCard(label: '[[Выручка, сум|Revenue, UZS]]', value: '[[9,4 млн|9.4M]]'),
    ],
  );
}
