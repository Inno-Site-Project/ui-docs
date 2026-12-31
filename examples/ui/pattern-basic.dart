class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 16,
    children: [
      SizedBox(height: 150, width: double.infinity, child: InnoPattern(InnoPatternKind.street)),
      SizedBox(
        height: 160,
        width: double.infinity,
        child: ColoredBox(
          color: Color(0xFF17171A),
          child: InnoPattern(InnoPatternKind.tiles, tone: InnoPatternTone.dark),
        ),
      ),
      SizedBox(
        height: 160,
        width: double.infinity,
        child: ColoredBox(
          color: Color(0xFFFFE6D5),
          child: InnoPattern(InnoPatternKind.waves, tone: InnoPatternTone.peach),
        ),
      ),
    ],
  );
}
