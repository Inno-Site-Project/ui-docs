class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Wrap(
    spacing: 8,
    runSpacing: 8,
    children: [
      InnoBadge('[[Черновик|Draft]]'),
      InnoBadge('[[Новый|New]]', tone: InnoTone.brand),
      InnoBadge('[[Опубликован|Published]]', tone: InnoTone.success, dot: true),
      InnoBadge('[[Ждёт оплаты|Payment due]]', tone: InnoTone.warning),
      InnoBadge('[[Отклонён|Rejected]]', tone: InnoTone.danger),
      InnoBadge('[[На проверке|In review]]', tone: InnoTone.info),
      InnoBadge('Business', tone: InnoTone.dark),
      InnoBadge('[[Архив|Archived]]', tone: InnoTone.outline),
    ],
  );
}
