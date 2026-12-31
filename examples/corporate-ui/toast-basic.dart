class Example extends StatelessWidget {
  const Example({super.key});

  // [[CorpToastProvider стоит один раз вокруг приложения|CorpToastProvider wraps the app once]]
  @override
  Widget build(BuildContext context) => CorpButton(
    '[[Отправить|Send]]',
    onPressed: () => context.corpToast(
      '[[Заявка отправлена|Request sent]]',
      description: '[[Скоро перезвоним|We will call you soon]]',
    ),
  );
}
