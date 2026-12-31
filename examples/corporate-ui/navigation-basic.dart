class Example extends StatefulWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  int _page = 4;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 24,
    children: [
      CorpBreadcrumbs(
        items: [
          (label: '[[Главная|Home]]', onPressed: () => widget.open('home')),
          (label: '[[Услуги|Services]]', onPressed: () => widget.open('services')),
          (label: '[[Монтаж|Installation]]', onPressed: null),
        ],
      ),
      CorpPagination(page: _page, pages: 12, onPage: (page) => setState(() => _page = page)),
    ],
  );
}
