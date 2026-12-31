class Example extends StatefulWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  InnoThemeMode _mode = InnoThemeMode.light;
  String _lang = 'ru';

  @override
  Widget build(BuildContext context) => CorpHeader(
    logo: const Text('[[Компания|Company]]'),
    nav: [
      CorpNavItem(
        '[[Решения|Solutions]]',
        description: '[[Что мы делаем для бизнеса|What we do for business]]',
        children: [
          CorpNavItem(
            '[[Оборудование|Equipment]]',
            description: '[[Поставка и установка|Supply and installation]]',
            onPressed: () => widget.open('equipment'),
          ),
          CorpNavItem(
            '[[Сервис|Service]]',
            description: '[[Обслуживание по договору|Maintenance contracts]]',
            onPressed: () => widget.open('service'),
          ),
        ],
      ),
      CorpNavItem('[[Новости|News]]', onPressed: () => widget.open('news')),
    ],
    tools: [
      CorpThemeMenu(value: _mode, onChanged: (v) => setState(() => _mode = v)),
      CorpLanguagePanel(
        value: _lang,
        languages: const [
          (code: 'ru', label: 'Русский'),
          (code: 'uz', label: 'Oʻzbekcha'),
          (code: 'en', label: 'English'),
        ],
        onChanged: (v) => setState(() => _lang = v),
      ),
    ],
    actionLabel: '[[Связаться|Contact us]]',
    onAction: () => widget.open('form'),
  );
}
