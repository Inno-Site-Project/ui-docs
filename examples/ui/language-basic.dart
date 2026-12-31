class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _lang = 'uz';

  @override
  Widget build(BuildContext context) => InnoLanguageSwitcher(
    current: _lang,
    languages: const [
      (code: 'uz', name: 'Oʻzbekcha'),
      (code: 'ru', name: 'Русский'),
      (code: 'en', name: 'English'),
    ],
    onSelect: (code) => setState(() => _lang = code),
  );
}
