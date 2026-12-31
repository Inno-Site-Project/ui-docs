class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _starred = true;
  bool _alerts = false;

  @override
  Widget build(BuildContext context) => Row(
    spacing: 4,
    children: [
      InnoToggle(
        pressed: _starred,
        icon: InnoIcons.star,
        label: '[[Избранное|Favourite]]',
        onChanged: (v) => setState(() => _starred = v),
      ),
      InnoToggle(
        pressed: _alerts,
        icon: InnoIcons.bell,
        label: '[[Уведомления|Notifications]]',
        onChanged: (v) => setState(() => _alerts = v),
      ),
    ],
  );
}
