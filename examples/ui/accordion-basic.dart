class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const InnoAccordion(
    initial: {0},
    items: [
      InnoAccordionItem(
        title: '[[Сколько идёт доставка?|How long does delivery take?]]',
        child: Text(
          '[[По Ташкенту один день, в другие города до трёх.|One day in Tashkent, up to three days elsewhere.]]',
        ),
      ),
      InnoAccordionItem(
        title: '[[Как вернуть товар?|How do I return an item?]]',
        child: Text('[[Напишите нам в течение десяти дней.|Write to us within ten days.]]'),
      ),
    ],
  );
}
