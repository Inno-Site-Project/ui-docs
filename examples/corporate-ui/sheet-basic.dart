class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => CorpButton(
    '[[Контакты|Contacts]]',
    variant: CorpButtonVariant.outline,
    onPressed: () => showCorpSheet<void>(
      context,
      builder: (context) => const CorpSheet(
        title: '[[Контакты|Contacts]]',
        child: CorpParagraph(
          '[[Ташкент, улица Примерная, 1. Каждый день с 9:00 до 18:00.|1 Sample street, Tashkent. Every day from 9:00 to 18:00.]]',
        ),
      ),
    ),
  );
}
