@Composable
fun Example(openNews: () -> Unit) {
    InnoArrowLink("[[Все новости|All news]]", onClick = openNews)
}
