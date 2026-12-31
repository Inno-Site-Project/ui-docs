class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Wrap(
    spacing: 8,
    runSpacing: 8,
    crossAxisAlignment: WrapCrossAlignment.center,
    children: [
      CorpButton('Sm', size: CorpButtonSize.sm, onPressed: () {}),
      CorpButton('Md', size: CorpButtonSize.md, onPressed: () {}),
      CorpButton('Lg', size: CorpButtonSize.lg, onPressed: () {}),
      CorpIconButton(InnoIcons.search, label: '[[Поиск|Search]]', onPressed: () {}),
      CorpButton(
        '[[Скачать|Download]]',
        variant: CorpButtonVariant.dark,
        icon: const InnoIcon(InnoIcons.download),
        onPressed: () {},
      ),
      CorpButton(
        '[[Подробнее|Learn more]]',
        variant: CorpButtonVariant.link,
        arrow: true,
        onPressed: () {},
      ),
      const CorpButton('[[Недоступна|Disabled]]', onPressed: null),
    ],
  );
}
