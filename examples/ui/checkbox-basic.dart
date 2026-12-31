class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _receipt = true;
  bool _keep = false;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 16,
    children: [
      InnoCheckbox(
        value: _receipt,
        label: '[[Присылать чек|Send me a receipt]]',
        description: '[[На почту после оплаты|By e-mail after payment]]',
        onChanged: (v) => setState(() => _receipt = v),
      ),
      InnoCheckbox(
        value: _keep,
        label: '[[Запомнить меня|Remember me]]',
        onChanged: (v) => setState(() => _keep = v),
      ),
      const InnoCheckbox(value: false, label: '[[Недоступно|Disabled]]', onChanged: null),
    ],
  );
}
