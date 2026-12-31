class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [
      InnoCardHeader(
        '[[Место на диске|Storage]]',
        description: '[[Фото и файлы сайта|Site photos and files]]',
        action: InnoButton(
          '[[Очистить|Clean up]]',
          variant: InnoButtonVariant.outline,
          size: InnoButtonSize.sm,
          onPressed: () {},
        ),
      ),
      const InnoCardBody(child: InnoProgress(66)),
      const InnoCardFooter(children: [Text('[[Занято 6,6 из 10 ГБ|6.6 of 10 GB used]]')]),
    ],
  );
}
