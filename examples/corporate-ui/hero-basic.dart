class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => CorpHero(
    '[[Оборудование и сервис|Equipment and service]]',
    description: '[[Один договор и один менеджер.|One contract, one manager.]]',
    image: const AssetImage('assets/hero.webp'),
    actions: [
      CorpButton(
        '[[Оставить заявку|Send a request]]',
        size: CorpButtonSize.lg,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
      CorpButton(
        '[[Решения|Solutions]]',
        variant: CorpButtonVariant.dark,
        size: CorpButtonSize.lg,
        arrow: true,
        expand: true,
        onPressed: () {},
      ),
    ],
  );
}
