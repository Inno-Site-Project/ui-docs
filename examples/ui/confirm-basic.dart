class Example extends StatelessWidget {
  const Example({super.key, required this.delete});
  final VoidCallback delete;

  @override
  Widget build(BuildContext context) => InnoButton(
    '[[Удалить заказ|Delete the order]]',
    variant: InnoButtonVariant.danger,
    onPressed: () async {
      final confirmed = await showInnoConfirm(
        context,
        title: '[[Удалить заказ 1042?|Delete order 1042?]]',
        description: '[[Вернуть его не получится.|This cannot be undone.]]',
        confirmLabel: '[[Удалить|Delete]]',
        danger: true,
      );
      if (confirmed) delete();
    },
  );
}
