@Composable
fun Example(openAbout: () -> Unit) {
    CorpShowcase(
        "[[Делаем сами, отвечаем сами|Our work, our responsibility]]",
        image = painterResource(R.drawable.work),
        eyebrow = "[[О нас|About us]]",
        description = "[[Своя бригада, свой склад и своя сервисная служба.|Our own crew, warehouse and service team.]]",
        actionLabel = "[[О компании|About the company]]",
        onAction = openAbout,
    )
}
