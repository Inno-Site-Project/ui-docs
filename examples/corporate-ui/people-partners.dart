class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => CorpGrid(
    columns: 6,
    children: [
      CorpPartnerLogo('[[Альфа|Alpha]]', onPressed: () => open('https://example.com')),
      const CorpPartnerLogo('[[Восток|Vostok]]'),
      const CorpPartnerLogo('[[Меридиан|Meridian]]'),
      const CorpPartnerLogo('[[Север|Sever]]'),
    ],
  );
}
