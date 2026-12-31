class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoPopover(
    align: InnoAlign.start,
    content: (context) => const Text(
      '[[Привезём завтра с 9:00 до 18:00. Курьер позвонит за час.|We deliver tomorrow from 9:00 to 18:00. The courier calls an hour before.]]',
    ),
    builder: (context, open) =>
        InnoButton('[[Доставка|Delivery]]', variant: InnoButtonVariant.outline, onPressed: open),
  );
}
