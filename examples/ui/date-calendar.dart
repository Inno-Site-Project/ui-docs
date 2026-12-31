class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  DateTime _day = DateTime(2026, 12, 20);

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [InnoCalendar(value: _day, onChanged: (v) => setState(() => _day = v))],
  );
}
