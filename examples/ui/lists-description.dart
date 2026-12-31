class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const InnoCard(
    children: [
      InnoCardBody(
        top: true,
        child: InnoDescriptionList(
          items: [
            (label: '[[Клиент|Customer]]', value: Text('[[Алишер Каримов|Alisher Karimov]]')),
            (
              label: '[[Адрес|Address]]',
              value: Text('[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]'),
            ),
            (label: '[[Оплата|Payment]]', value: Text('[[Картой|By card]]')),
          ],
        ),
      ),
    ],
  );
}
