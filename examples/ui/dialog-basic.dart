class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoButton(
    '[[Переименовать|Rename]]',
    onPressed: () => showInnoDialog<void>(
      context,
      builder: (context) => InnoDialog(
        title: '[[Название сайта|Site name]]',
        description: '[[Адрес сайта не изменится|The site address stays the same]]',
        size: InnoOverlaySize.sm,
        actions: [
          InnoButton(
            '[[Отмена|Cancel]]',
            variant: InnoButtonVariant.outline,
            onPressed: () => Navigator.pop(context),
          ),
          InnoButton('[[Сохранить|Save]]', onPressed: () => Navigator.pop(context)),
        ],
        child: const InnoField(
          label: '[[Название|Name]]',
          child: InnoInput(initialValue: '[[Кофейня|Coffee shop]]'),
        ),
      ),
    ),
  );
}
