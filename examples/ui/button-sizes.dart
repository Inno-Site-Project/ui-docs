class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Wrap(
    spacing: 12,
    runSpacing: 12,
    crossAxisAlignment: WrapCrossAlignment.center,
    children: [
      InnoButton('Sm', size: InnoButtonSize.sm, onPressed: () {}),
      InnoButton('Md', size: InnoButtonSize.md, onPressed: () {}),
      InnoButton('Lg', size: InnoButtonSize.lg, onPressed: () {}),
      InnoButton('Xl', size: InnoButtonSize.xl, onPressed: () {}),
      InnoIconButton(InnoIcons.plus, label: '[[Добавить|Add]]', onPressed: () {}),
      InnoIconButton(
        InnoIcons.plus,
        label: '[[Добавить|Add]]',
        variant: InnoButtonVariant.outline,
        size: InnoButtonSize.sm,
        onPressed: () {},
      ),
    ],
  );
}
