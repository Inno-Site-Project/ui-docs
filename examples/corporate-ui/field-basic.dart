class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String? _city = 'tashkent';

  @override
  Widget build(BuildContext context) => Column(
    spacing: 20,
    children: [
      const CorpField(
        label: '[[Имя|Name]]',
        hint: '[[Как к вам обращаться|What should we call you]]',
        child: CorpInput(),
      ),
      const CorpField(
        label: '[[Телефон|Phone]]',
        error: '[[Проверьте номер|Check the number]]',
        child: CorpPhoneInput(),
      ),
      CorpField(
        label: '[[Город|City]]',
        child: CorpSelect(
          value: _city,
          onChanged: (v) => setState(() => _city = v),
          options: const [
            CorpOption('tashkent', '[[Ташкент|Tashkent]]'),
            CorpOption('samarkand', '[[Самарканд|Samarkand]]'),
          ],
        ),
      ),
      const CorpField(label: '[[Комментарий|Comment]]', optional: true, child: CorpTextarea()),
    ],
  );
}
