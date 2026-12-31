class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    spacing: 16,
    children: [InnoCodeBlock('flutter pub add innomart_ui'), InnoCopyField('cafe.on-inno.site')],
  );
}
