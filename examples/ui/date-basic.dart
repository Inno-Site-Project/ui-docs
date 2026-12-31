class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  DateTime _day = DateTime(2026, 12, 20);
  InnoTime _opens = const InnoTime(9, 0);
  DateTime _publish = DateTime(2026, 12, 20, 9);

  @override
  Widget build(BuildContext context) => Column(
    spacing: 16,
    children: [
      InnoField(
        label: '[[День доставки|Delivery day]]',
        child: InnoDatePicker(
          value: _day,
          min: DateTime(2026, 12, 15),
          onChanged: (v) => setState(() => _day = v),
        ),
      ),
      InnoField(
        label: '[[Открытие|Opening time]]',
        child: InnoTimePicker(
          value: _opens,
          step: 15,
          onChanged: (v) => setState(() => _opens = v),
        ),
      ),
      InnoField(
        label: '[[Публикация|Publish at]]',
        child: InnoDateTimePicker(value: _publish, onChanged: (v) => setState(() => _publish = v)),
      ),
    ],
  );
}
