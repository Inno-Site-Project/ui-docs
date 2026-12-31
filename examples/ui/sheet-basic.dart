class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoButton(
    '[[Открыть заказ|Open the order]]',
    variant: InnoButtonVariant.outline,
    onPressed: () => showInnoSheet<void>(
      context,
      size: InnoOverlaySize.sm,
      builder: (context) => InnoSheet(
        title: '[[Заказ 1042|Order 1042]]',
        description: '[[Принят сегодня в 12:40|Received today at 12:40]]',
        actions: [InnoButton('[[Готово|Done]]', onPressed: () => Navigator.pop(context))],
        children: const [
          InnoSheetCard(
            title: '[[Клиент|Customer]]',
            children: [
              InnoDescriptionList(
                items: [
                  (label: '[[Имя|Name]]', value: Text('[[Алишер|Alisher]]')),
                  (label: '[[Сумма|Total]]', value: Text('120 000')),
                ],
              ),
            ],
          ),
        ],
      ),
    ),
  );
}
