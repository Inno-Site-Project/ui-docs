class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 20,
    children: [
      Wrap(
        spacing: 8,
        runSpacing: 8,
        children: [
          CorpBadge('[[Обычная|Neutral]]'),
          CorpBadge('[[Новое|New]]', tone: CorpTone.brand),
          CorpBadge('[[Акция|Offer]]', tone: CorpTone.soft),
          CorpBadge('[[Проект|Project]]', tone: CorpTone.dark),
          CorpBadge('[[В наличии|In stock]]', tone: CorpTone.success),
          CorpBadge('[[Мало|Running low]]', tone: CorpTone.warning),
          CorpBadge('[[Нет|Sold out]]', tone: CorpTone.danger),
          CorpBadge('[[Под заказ|On order]]', tone: CorpTone.info),
        ],
      ),
      CorpNote(
        title: '[[Обратите внимание|Please note]]',
        text: '[[Склад закрыт 1 и 2 января.|The warehouse is closed on January 1 and 2.]]',
      ),
      CorpNote(text: '[[Заявка принята.|Your request is accepted.]]', tone: CorpNoteTone.success),
    ],
  );
}
