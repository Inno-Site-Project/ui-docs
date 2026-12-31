class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => Wrap(
    spacing: 12,
    runSpacing: 12,
    children: [
      InnoButton('[[Основная|Primary]]', onPressed: () {}),
      InnoButton('[[Оранжевая|Brand]]', variant: InnoButtonVariant.brand, onPressed: () {}),
      InnoButton('[[Вторичная|Outline]]', variant: InnoButtonVariant.outline, onPressed: () {}),
      InnoButton('[[Прозрачная|Ghost]]', variant: InnoButtonVariant.ghost, onPressed: () {}),
      InnoButton('[[Мягкая|Soft]]', variant: InnoButtonVariant.soft, onPressed: () {}),
      InnoButton(
        '[[Удалить|Delete]]',
        variant: InnoButtonVariant.danger,
        icon: const InnoIcon(InnoIcons.trash2),
        onPressed: () {},
      ),
      InnoButton('[[Ссылка|Link]]', variant: InnoButtonVariant.link, onPressed: () {}),
    ],
  );
}
