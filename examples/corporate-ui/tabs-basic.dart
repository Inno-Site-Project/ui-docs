class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _tab = 'offices';

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 16,
    children: [
      CorpTabs(
        value: _tab,
        onChanged: (v) => setState(() => _tab = v),
        tabs: const [
          CorpTab('offices', '[[Офисы|Offices]]'),
          CorpTab('shops', '[[Магазины|Shops]]'),
        ],
      ),
      CorpParagraph(
        _tab == 'offices'
            ? '[[Офисы от 50 до 500 мест.|Offices for 50 to 500 people.]]'
            : '[[Магазины и витрины.|Shops and shop windows.]]',
      ),
    ],
  );
}
