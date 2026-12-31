class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  List<String> _days = ['mon', 'wed'];
  List<String> _tags = ['[[кофе|coffee]]'];

  @override
  Widget build(BuildContext context) => Column(
    spacing: 16,
    children: [
      InnoMultiSelect(
        value: _days,
        label: '[[Рабочие дни|Working days]]',
        onChanged: (v) => setState(() => _days = v),
        options: const [
          InnoOption('mon', '[[Понедельник|Monday]]'),
          InnoOption('tue', '[[Вторник|Tuesday]]'),
          InnoOption('wed', '[[Среда|Wednesday]]'),
        ],
      ),
      InnoTagsInput(
        value: _tags,
        max: 5,
        placeholder: '[[Добавьте метку|Add a tag]]',
        onChanged: (v) => setState(() => _tags = v),
      ),
    ],
  );
}
