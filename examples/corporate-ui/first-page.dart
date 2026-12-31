void main() => runApp(const App());

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) => WidgetsApp(
    color: const Color(0xFFFF6900),
    pageRouteBuilder: <T>(settings, builder) =>
        PageRouteBuilder<T>(settings: settings, pageBuilder: (context, _, _) => builder(context)),
    builder: (context, child) => CorpTheme(child: CorpToastProvider(child: child!)),
    home: const HomePage(),
  );
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) => ColoredBox(
    color: context.corp.colors.background,
    child: SafeArea(
      child: Column(
        children: [
          CorpHeader(
            logo: const Text('[[Компания|Company]]'),
            nav: [CorpNavItem('[[Услуги|Services]]', onPressed: () {})],
            actionLabel: '[[Связаться|Contact us]]',
            onAction: () {},
          ),
          Expanded(
            child: ListView(
              children: [
                CorpHero(
                  '[[Оборудование и сервис|Equipment and service]]',
                  description: '[[Поставляем и обслуживаем|We supply it and look after it]]',
                  image: const AssetImage('assets/hero.webp'),
                  actions: [
                    CorpButton(
                      '[[Оставить заявку|Send a request]]',
                      size: CorpButtonSize.lg,
                      arrow: true,
                      expand: true,
                      onPressed: () {},
                    ),
                  ],
                ),
                const CorpSection(
                  child: Column(
                    children: [
                      CorpSectionHeader('[[Возможности|What we do]]'),
                      CorpGrid(
                        children: [
                          CorpFeatureCard(
                            '[[Монтаж|Installation]]',
                            text:
                                '[[Привозим, собираем и проверяем.|We deliver, assemble and test.]]',
                          ),
                          CorpFeatureCard(
                            '[[Сервис|Service]]',
                            text: '[[Приезжаем в день обращения.|We come the day you call.]]',
                          ),
                          CorpFeatureCard(
                            '[[Проекты|Projects]]',
                            text: '[[Считаем и сдаём под ключ.|From estimate to handover.]]',
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const CorpFooter(
                  logo: Text('[[Компания|Company]]'),
                  note: '[[© 2026 Компания|© 2026 Company]]',
                ),
              ],
            ),
          ),
        ],
      ),
    ),
  );
}
