class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  int _stars = 4;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 12,
    children: [
      const InnoRating(5),
      InnoRating(_stars.toDouble(), onChanged: (v) => setState(() => _stars = v)),
    ],
  );
}
