class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  num? _count = 2;

  @override
  Widget build(BuildContext context) =>
      InnoNumberInput(value: _count, min: 1, max: 99, onChanged: (v) => setState(() => _count = v));
}
