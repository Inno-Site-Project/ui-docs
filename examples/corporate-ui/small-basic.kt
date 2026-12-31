@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(20.dp)) {
        CorpAvatar("[[Мадина Юсупова|Madina Yusupova]]")
        CorpProgress(64f, "[[Готово|Done]]")
        CorpSeparator(space = 0.dp)
        CorpSkeleton(Modifier.fillMaxWidth().height(64.dp))
    }
}
