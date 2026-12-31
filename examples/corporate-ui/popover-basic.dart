class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Row(
    spacing: 8,
    children: [
      CorpPopover(
        align: InnoAlign.start,
        content: (context) =>
            const CorpParagraph('[[Каждый день с 9:00 до 18:00.|Every day from 9:00 to 18:00.]]'),
        builder: (context, open) => CorpButton(
          '[[Часы работы|Opening hours]]',
          variant: CorpButtonVariant.outline,
          onPressed: open,
        ),
      ),
      CorpTooltip(
        message: '[[Ответим за час|We reply within an hour]]',
        child: CorpButton(
          '[[Наведите|Hover me]]',
          variant: CorpButtonVariant.soft,
          onPressed: () {},
        ),
      ),
    ],
  );
}
