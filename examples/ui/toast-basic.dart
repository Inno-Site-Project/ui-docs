class Example extends StatelessWidget {
  const Example({super.key});

  // [[InnoToastProvider стоит один раз вокруг приложения|InnoToastProvider wraps the app once]]
  @override
  Widget build(BuildContext context) => Row(
    spacing: 12,
    children: [
      InnoButton(
        '[[Сохранить|Save]]',
        onPressed: () => context.toast(
          '[[Сохранено|Saved]]',
          description: '[[Изменения уже на сайте|The changes are live]]',
        ),
      ),
      InnoButton(
        '[[Показать ошибку|Show an error]]',
        variant: InnoButtonVariant.outline,
        onPressed: () => context.toast('[[Нет связи|No connection]]', tone: InnoToastTone.error),
      ),
    ],
  );
}
