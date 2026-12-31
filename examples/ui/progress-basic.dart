class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 16,
    children: [
      InnoProgress(40),
      InnoProgress(85),
      InnoProgress(97),
      InnoProgress(60, tone: InnoTone.success),
    ],
  );
}
