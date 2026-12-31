class Example extends StatelessWidget {
  const Example({super.key});

  // [[CorpToastProvider стоит один раз вокруг приложения|CorpToastProvider wraps the app once]]
  @override
  Widget build(BuildContext context) => CorpFormCard(
    title: '[[Оставьте заявку|Send a request]]',
    description: '[[Перезвоним в течение часа.|We call back within an hour.]]',
    children: [
      const CorpField(label: '[[Имя|Name]]', child: CorpInput()),
      const CorpField(label: '[[Телефон|Phone]]', child: CorpPhoneInput()),
      CorpSubmitButton(
        '[[Отправить|Send]]',
        onPressed: () => context.corpToast('[[Заявка отправлена|Request sent]]'),
      ),
    ],
  );
}
