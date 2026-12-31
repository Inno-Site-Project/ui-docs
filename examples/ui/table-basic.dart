const _orders = [
  (id: 1042, name: '[[Алишер|Alisher]]', sum: '120 000', paid: true),
  (id: 1041, name: '[[Мадина|Madina]]', sum: '86 000', paid: false),
  (id: 1040, name: '[[Тимур|Timur]]', sum: '240 000', paid: true),
];

class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [
      InnoTable(
        columns: const [
          InnoColumn('[[Заказ|Order]]'),
          InnoColumn('[[Клиент|Customer]]'),
          InnoColumn('[[Сумма|Total]]', end: true),
          InnoColumn('[[Оплата|Payment]]'),
        ],
        rows: [
          for (final order in _orders)
            [
              Text('${order.id}'),
              Text(order.name),
              Text(order.sum),
              order.paid
                  ? const InnoBadge('[[Оплачен|Paid]]', tone: InnoTone.success)
                  : const InnoBadge('[[Ждёт|Waiting]]', tone: InnoTone.warning),
            ],
        ],
      ),
    ],
  );
}
