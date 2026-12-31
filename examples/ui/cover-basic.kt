@Composable
fun Example() {
    InnoCover(
        "[[Соберите сайт за вечер|Build a site in an evening]]",
        description = "[[Выберите шаблон и впишите свои тексты.|Pick a template and add your own words.]]",
        actions = { InnoButton("[[Начать|Get started]]", variant = InnoButtonVariant.Dark) {} },
    )
}
