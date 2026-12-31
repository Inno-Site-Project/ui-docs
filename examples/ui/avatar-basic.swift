struct Example: View {
    let people = ["[[Алишер Каримов|Alisher Karimov]]", "[[Мадина Юсупова|Madina Yusupova]]", "[[Тимур Рашидов|Timur Rashidov]]", "[[Нигора Азизова|Nigora Azizova]]", "[[Олег Ким|Oleg Kim]]"]

    var body: some View {
        HStack(spacing: 20) {
            InnoAvatar("[[Алишер Каримов|Alisher Karimov]]", size: 48)
            InnoAvatar("[[Мадина|Madina]]", size: 48, square: true, single: true)
            InnoAvatarGroup(people.map { InnoPerson($0) }, max: 3, size: 40)
        }
    }
}
