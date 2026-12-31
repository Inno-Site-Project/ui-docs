class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _view = 'day';

  @override
  Widget build(BuildContext context) => InnoSegmented(
    value: _view,
    onChanged: (v) => setState(() => _view = v),
    options: const [
      InnoSegment('day', '[[День|Day]]'),
      InnoSegment('month', '[[Месяц|Month]]', icon: InnoIcons.calendarDays),
    ],
  );
}
