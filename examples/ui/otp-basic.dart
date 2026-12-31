class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _code = '';

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 12,
    children: [
      InnoOtpInput(onCompleted: (code) => setState(() => _code = code)),
      Text(
        _code.isEmpty
            ? '[[Введите код из SMS|Enter the code from the SMS]]'
            : '[[Введён код|Code entered]]: $_code',
      ),
    ],
  );
}
