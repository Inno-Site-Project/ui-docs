class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _busy = false;

  Future<void> _send() async {
    setState(() => _busy = true);
    await Future<void>.delayed(const Duration(milliseconds: 1500));
    if (mounted) setState(() => _busy = false);
  }

  @override
  Widget build(BuildContext context) => CorpSubmitButton(
    _busy ? '[[Отправляем|Sending]]' : '[[Отправить|Send]]',
    busy: _busy,
    onPressed: _send,
  );
}
