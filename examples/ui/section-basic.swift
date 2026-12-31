struct Example: View {
    let openAbout: () -> Void

    var body: some View {
        InnoContainer {
            InnoSectionHeader("[[О нас|About us]]", description: "[[Жарим кофе с 2019 года|Roasting coffee since 2019]]", linkLabel: "[[Подробнее|Learn more]]", onLink: openAbout)
            InnoBody("[[Зерно привозим сами и обжариваем каждую неделю.|We import the beans ourselves and roast every week.]]")
            InnoCheckList(["[[Свежая обжарка|Fresh roast]]", "[[Доставка по городу|City delivery]]"])
        }
    }
}
