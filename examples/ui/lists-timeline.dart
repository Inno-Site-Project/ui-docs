class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const InnoTimeline(
    items: [
      InnoTimelineItem(
        '[[Передан курьеру|Handed to the courier]]',
        time: '14:10',
        icon: InnoIcons.mapPin,
        tone: InnoTone.brand,
      ),
      InnoTimelineItem(
        '[[Оплачен|Paid]]',
        time: '12:45',
        description: '[[Картой, 120 000 сум|By card, 120,000 UZS]]',
        icon: InnoIcons.check,
        tone: InnoTone.success,
      ),
      InnoTimelineItem('[[Заказ создан|Order created]]', time: '12:40'),
    ],
  );
}
