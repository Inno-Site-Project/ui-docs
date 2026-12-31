class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 20,
    children: [
      CorpAvatar('[[Мадина Юсупова|Madina Yusupova]]'),
      CorpProgress(64, label: '[[Готово|Done]]'),
      CorpSeparator(space: 0),
      CorpSkeleton(height: 64),
    ],
  );
}
