class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Row(
    spacing: 20,
    children: [
      InnoAvatar('[[Алишер Каримов|Alisher Karimov]]', size: 48),
      InnoAvatar('[[Мадина|Madina]]', size: 48, square: true, single: true),
      InnoAvatarGroup(
        max: 3,
        size: 40,
        people: [
          (name: '[[Алишер Каримов|Alisher Karimov]]', image: null),
          (name: '[[Мадина Юсупова|Madina Yusupova]]', image: null),
          (name: '[[Тимур Рашидов|Timur Rashidov]]', image: null),
          (name: '[[Нигора Азизова|Nigora Azizova]]', image: null),
          (name: '[[Олег Ким|Oleg Kim]]', image: null),
        ],
      ),
    ],
  );
}
