class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  bool _telegram = true;

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [
      InnoCardBody(
        top: true,
        child: Column(
          children: [
            InnoSettingRow(
              '[[Уведомления в Telegram|Telegram notifications]]',
              description: '[[О новых заказах|About new orders]]',
              child: InnoSwitch(value: _telegram, onChanged: (v) => setState(() => _telegram = v)),
            ),
            InnoSettingRow(
              '[[Пароль|Password]]',
              description: '[[Меняли в марте|Changed in March]]',
              child: InnoButton(
                '[[Сменить|Change]]',
                variant: InnoButtonVariant.outline,
                size: InnoButtonSize.sm,
                onPressed: () {},
              ),
            ),
          ],
        ),
      ),
    ],
  );
}
