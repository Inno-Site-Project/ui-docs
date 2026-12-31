class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _phone = '';

  @override
  Widget build(BuildContext context) => InnoField(
    label: '[[Телефон|Phone]]',
    hint: _phone.length == 9
        ? '[[Номер полный|The number is complete]]'
        : '[[Девять цифр после +998|Nine digits after +998]]',
    child: InnoPhoneInput(onChanged: (v) => setState(() => _phone = v)),
  );
}
