class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Column(
    spacing: 16,
    children: [
      const InnoArt(kind: InnoArtKind.empty),
      const InnoArt(kind: InnoArtKind.notFound),
      Container(
        height: 200,
        color: context.inno.colors.brand,
        child: const InnoPattern(InnoPatternKind.sceneSite, tone: InnoPatternTone.orange),
      ),
    ],
  );
}
