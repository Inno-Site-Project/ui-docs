class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _on = true;

  @override
  Widget build(BuildContext context) => Row(
    spacing: 12,
    children: [
      InnoSwitch(
        value: _on,
        label: '[[Сайт виден всем|The site is public]]',
        onChanged: (v) => setState(() => _on = v),
      ),
      InnoLabel(
        _on ? '[[Сайт виден всем|The site is public]]' : '[[Сайт скрыт|The site is hidden]]',
      ),
    ],
  );
}
