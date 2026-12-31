class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  int _page = 4;

  @override
  Widget build(BuildContext context) =>
      InnoPagination(page: _page, total: 20, onPage: (page) => setState(() => _page = page));
}
