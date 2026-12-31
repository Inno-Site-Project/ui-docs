class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Column(
    spacing: 8,
    children: [
      CorpButton('[[Основная|Primary]]', arrow: true, expand: true, onPressed: () {}),
      CorpButton(
        '[[Тёмная|Dark]]',
        variant: CorpButtonVariant.dark,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
      CorpButton(
        '[[Мягкая|Soft]]',
        variant: CorpButtonVariant.soft,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
      CorpButton(
        '[[Контурная|Outline]]',
        variant: CorpButtonVariant.outline,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
      CorpButton(
        '[[Прозрачная|Ghost]]',
        variant: CorpButtonVariant.ghost,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
      CorpButton(
        '[[Удалить|Delete]]',
        variant: CorpButtonVariant.danger,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
    ],
  );
}
