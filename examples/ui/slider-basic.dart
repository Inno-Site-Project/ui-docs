class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  double _from = 200;
  double _to = 700;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 12,
    children: [
      InnoRangeSlider(
        start: _from,
        end: _to,
        max: 1000,
        step: 50,
        label: '[[Цена|Price]]',
        onChanged: (start, end) => setState(() {
          _from = start;
          _to = end;
        }),
      ),
      Text('[[Цена, тыс. сум|Price, thousand UZS]]: ${_from.round()} – ${_to.round()}'),
    ],
  );
}
