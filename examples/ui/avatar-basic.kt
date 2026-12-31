@Composable
fun Example() {
    val people = listOf("[[Алишер Каримов|Alisher Karimov]]", "[[Мадина Юсупова|Madina Yusupova]]", "[[Тимур Рашидов|Timur Rashidov]]", "[[Нигора Азизова|Nigora Azizova]]", "[[Олег Ким|Oleg Kim]]")
    Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        InnoAvatar("[[Алишер Каримов|Alisher Karimov]]", size = 48.dp)
        InnoAvatar("[[Мадина|Madina]]", size = 48.dp, square = true, single = true)
        InnoAvatarGroup(people.map { InnoPerson(it) }, max = 3, size = 40.dp)
    }
}
