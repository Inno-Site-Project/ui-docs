class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 20,
    children: [
      InnoField(
        label: '[[Название|Name]]',
        hint: '[[Видно клиентам|Visible to customers]]',
        child: InnoInput(placeholder: '[[Кофейня на углу|Corner coffee shop]]'),
      ),
      InnoField(
        label: 'E-mail',
        error: '[[Проверьте адрес|Check the address]]',
        child: InnoInput(initialValue: 'info@', keyboardType: TextInputType.emailAddress),
      ),
      InnoField(label: '[[Комментарий|Comment]]', optional: true, child: InnoTextarea()),
    ],
  );
}
