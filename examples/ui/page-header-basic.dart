class Example extends StatelessWidget {
  const Example({super.key, required this.openCompany});
  final VoidCallback openCompany;

  @override
  Widget build(BuildContext context) => InnoPageHeader(
    '[[Сайты|Sites]]',
    breadcrumbs: [
      (label: '[[Компания|Company]]', onPressed: openCompany),
      (label: '[[Сайты|Sites]]', onPressed: null),
    ],
    badge: const InnoBadge('3'),
    actions: [
      InnoButton('[[Новый сайт|New site]]', icon: const InnoIcon(InnoIcons.plus), onPressed: () {}),
    ],
  );
}
