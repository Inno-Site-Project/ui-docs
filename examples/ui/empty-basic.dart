class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoEmptyState(
    '[[Заказов пока нет|No orders yet]]',
    description:
        '[[Первый заказ появится здесь, как только его оформят на сайте.|The first order shows up here as soon as someone places it.]]',
    action: InnoButton('[[Открыть сайт|Open the site]]', onPressed: () {}),
  );
}
