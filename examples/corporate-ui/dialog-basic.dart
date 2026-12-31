class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => CorpButton(
    '[[Условия сервиса|Service terms]]',
    onPressed: () => showCorpDialog<void>(
      context,
      builder: (context) => CorpDialog(
        title: '[[Условия сервиса|Service terms]]',
        description: '[[Коротко о главном|The short version]]',
        actions: [
          CorpButton(
            '[[Понятно|Got it]]',
            variant: CorpButtonVariant.dark,
            onPressed: () => Navigator.pop(context),
          ),
        ],
        child: const CorpParagraph(
          '[[Мастер приезжает в день обращения. Гарантия на работу три года.|A technician comes the day you call. The work is guaranteed for three years.]]',
        ),
      ),
    ),
  );
}
