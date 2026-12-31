@Composable
fun Example(openCompany: () -> Unit) {
    InnoPageHeader(
        "[[Сайты|Sites]]",
        breadcrumbs = listOf(InnoCrumb("[[Компания|Company]]", openCompany), InnoCrumb("[[Сайты|Sites]]")),
        badge = { InnoBadge("3") },
        actions = { InnoButton("[[Новый сайт|New site]]", icon = { InnoIcon(InnoIcons.Plus) }) {} },
    )
}
