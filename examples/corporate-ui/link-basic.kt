@Composable
fun Example(openNews: () -> Unit) {
    CorpMoreLink("[[Все новости|All news]]", onClick = openNews)
}
