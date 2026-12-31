void main() => runApp(const App());

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) => WidgetsApp(
    color: const Color(0xFFFE6703),
    pageRouteBuilder: <T>(settings, builder) =>
        PageRouteBuilder<T>(settings: settings, pageBuilder: (context, _, _) => builder(context)),
    builder: (context, child) => InnoTheme(child: InnoToastProvider(child: child!)),
    home: const Orders(),
  );
}

class Orders extends StatelessWidget {
  const Orders({super.key});

  @override
  Widget build(BuildContext context) => ColoredBox(
    color: context.inno.colors.background,
    child: SafeArea(
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          InnoCard(
            children: [
              const InnoCardHeader('[[Заказы|Orders]]', description: '[[За сегодня|Today]]'),
              InnoCardBody(
                child: InnoButton(
                  '[[Создать заказ|Create an order]]',
                  onPressed: () => context.toast('[[Заказ создан|Order created]]'),
                ),
              ),
            ],
          ),
        ],
      ),
    ),
  );
}
