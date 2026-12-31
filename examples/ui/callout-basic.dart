class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Column(
    spacing: 12,
    children: [
      const InnoCallout(
        title: '[[Домен подключается|The domain is being connected]]',
        text: '[[Обычно это занимает час.|This usually takes an hour.]]',
        icon: InnoIcons.info,
      ),
      const InnoCallout(
        text: '[[Тариф заканчивается через три дня.|Your plan ends in three days.]]',
        tone: InnoTone.warning,
        icon: InnoIcons.triangleAlert,
      ),
      const InnoCallout(text: '[[Оплата не прошла.|The payment failed.]]', tone: InnoTone.danger),
      InnoPlanGate(
        '[[Свой домен есть на тарифе Business|A custom domain comes with the Business plan]]',
        action: InnoButton('[[Подключить|Upgrade]]', size: InnoButtonSize.sm, onPressed: () {}),
      ),
    ],
  );
}
