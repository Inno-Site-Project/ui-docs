class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _tab = 'new';

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 14,
    children: [
      InnoTabs(
        value: _tab,
        onChanged: (v) => setState(() => _tab = v),
        tabs: const [
          InnoTab('new', '[[Новые|New]]', count: 3),
          InnoTab('done', '[[Выполненные|Completed]]', count: 18),
          InnoTab('cancelled', '[[Отменённые|Cancelled]]'),
        ],
      ),
      InnoCard(
        children: [
          InnoCardBody(
            top: true,
            child: switch (_tab) {
              'new' => const Text('[[Три заказа ждут ответа.|Three orders need a reply.]]'),
              'done' => const Text('[[Все доставлены.|All delivered.]]'),
              _ => const Text('[[Отмен нет.|No cancellations.]]'),
            },
          ),
        ],
      ),
    ],
  );
}
