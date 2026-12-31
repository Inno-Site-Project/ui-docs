class Example extends StatelessWidget {
  const Example({super.key, required this.openNews});
  final VoidCallback openNews;

  @override
  Widget build(BuildContext context) =>
      InnoArrowLink('[[Все новости|All news]]', onPressed: openNews);
}
