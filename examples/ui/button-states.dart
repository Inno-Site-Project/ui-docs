class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _saving = false;

  Future<void> _save() async {
    setState(() => _saving = true);
    await Future<void>.delayed(const Duration(milliseconds: 1500));
    if (mounted) setState(() => _saving = false);
  }

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 12,
    children: [
      InnoButton('[[Сохранить|Save]]', loading: _saving, onPressed: _save),
      const InnoButton('[[Недоступна|Disabled]]', onPressed: null),
      InnoButton(
        '[[На всю ширину|Full width]]',
        variant: InnoButtonVariant.outline,
        expand: true,
        onPressed: () {},
      ),
    ],
  );
}
