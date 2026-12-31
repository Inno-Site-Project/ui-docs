class Example extends StatelessWidget {
  const Example({super.key, required this.open});
  final ValueChanged<String> open;

  @override
  Widget build(BuildContext context) => CorpFooter(
    logo: const Text('[[Компания|Company]]'),
    slogan: '[[Оборудование и сервис для бизнеса|Equipment and service for business]]',
    contacts: [
      (
        icon: InnoIcons.phone,
        label: '+998 00 000 00 00',
        onPressed: () => open('tel:+998000000000'),
      ),
      (
        icon: InnoIcons.mapPin,
        label: '[[Ташкент, улица Примерная, 1|1 Sample street, Tashkent]]',
        onPressed: null,
      ),
    ],
    columns: [
      (
        title: '[[Решения|Solutions]]',
        links: [
          (label: '[[Оборудование|Equipment]]', onPressed: () => open('equipment')),
          (label: '[[Сервис|Service]]', onPressed: () => open('service')),
        ],
      ),
      (
        title: '[[Компания|Company]]',
        links: [
          (label: '[[О нас|About us]]', onPressed: () => open('about')),
          (label: '[[Новости|News]]', onPressed: () => open('news')),
        ],
      ),
    ],
    note: '[[© 2026 Компания|© 2026 Company]]',
    links: [(label: '[[Конфиденциальность|Privacy]]', onPressed: () => open('privacy'))],
  );
}
