class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 16,
    children: [
      InnoSpinner(label: '[[Загружаем|Loading]]'),
      InnoCard(
        children: [
          InnoCardBody(
            top: true,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              spacing: 12,
              children: [
                InnoSkeleton(width: 220, height: 20),
                InnoSkeleton(height: 20),
                InnoSkeleton(width: 160, height: 20),
              ],
            ),
          ),
        ],
      ),
    ],
  );
}
