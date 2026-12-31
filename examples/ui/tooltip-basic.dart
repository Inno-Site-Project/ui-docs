class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoTooltip(
    message: '[[Поделиться ссылкой|Share the link]]',
    child: InnoIconButton(
      InnoIcons.link,
      label: '[[Поделиться ссылкой|Share the link]]',
      variant: InnoButtonVariant.outline,
      onPressed: () {},
    ),
  );
}
