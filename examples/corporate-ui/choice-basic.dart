class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _agree = true;
  String? _reply = 'call';
  bool _news = true;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 20,
    children: [
      CorpCheckbox(
        value: _agree,
        label: '[[Согласен на обработку данных|I agree to data processing]]',
        onChanged: (v) => setState(() => _agree = v),
      ),
      CorpRadioGroup(
        value: _reply,
        onChanged: (v) => setState(() => _reply = v),
        options: const [
          CorpOption('call', '[[Позвонить|Call me]]'),
          CorpOption('text', '[[Написать|Text me]]'),
        ],
      ),
      CorpSwitch(
        value: _news,
        label: '[[Получать новости|Send me news]]',
        onChanged: (v) => setState(() => _news = v),
      ),
    ],
  );
}
