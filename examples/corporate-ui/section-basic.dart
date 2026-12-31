class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => CorpSection(
    tone: CorpSectionTone.surface,
    child: Column(
      children: [
        CorpSectionHeader(
          '[[Услуги|Services]]',
          description: '[[Всё для офиса и магазина|Everything for offices and shops]]',
          linkLabel: '[[Все услуги|All services]]',
          onLink: () => open('services'),
        ),
        CorpGrid(
          columns: 2,
          children: [
            CorpPanel(
              onPressed: () => open('supply'),
              child: const CorpParagraph('[[Поставка|Supply]]'),
            ),
            CorpPanel(
              onPressed: () => open('support'),
              child: const CorpParagraph('[[Обслуживание|Maintenance]]'),
            ),
          ],
        ),
      ],
    ),
  );
}
