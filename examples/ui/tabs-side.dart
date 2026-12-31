class Example extends StatefulWidget {
  const Example({super.key});

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  String _tab = 'general';

  @override
  Widget build(BuildContext context) => Row(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 14,
    children: [
      InnoSideTabs(
        value: _tab,
        onChanged: (v) => setState(() => _tab = v),
        tabs: const [
          InnoTab('general', '[[Общие|General]]', icon: InnoIcons.settings),
          InnoTab('domains', '[[Домены|Domains]]', icon: InnoIcons.globe),
          InnoTab('alerts', '[[Уведомления|Notifications]]', icon: InnoIcons.bell),
        ],
      ),
      Expanded(
        child: InnoCard(
          children: [
            InnoCardBody(
              top: true,
              child: switch (_tab) {
                'general' => const Text(
                  '[[Название, язык и часовой пояс.|Name, language and time zone.]]',
                ),
                'domains' => const Text('[[Адреса сайта.|Site addresses.]]'),
                _ => const Text('[[Почта и Telegram.|E-mail and Telegram.]]'),
              },
            ),
          ],
        ),
      ),
    ],
  );
}
