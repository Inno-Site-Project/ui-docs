class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [
      const InnoCardHeader('[[Заказы за неделю|Orders this week]]'),
      InnoCardBody(
        child: InnoBarChart(const [4, 8, 6, 10, 7, 12, 9], labels: context.inno.text.week),
      ),
    ],
  );
}
