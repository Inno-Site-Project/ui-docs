class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoCarousel(
    height: 200,
    interval: const Duration(seconds: 6),
    label: '[[Фото офиса|Office photos]]',
    children: [
      for (final photo in const ['office', 'work', 'hero'])
        Image.asset('assets/$photo.webp', fit: BoxFit.cover),
    ],
  );
}
