struct Example: View {
    let openCompany: () -> Void

    var body: some View {
        InnoPageHeader("[[Сайты|Sites]]", breadcrumbs: [InnoCrumb("[[Компания|Company]]", action: openCompany), InnoCrumb("[[Сайты|Sites]]")]) {
            InnoBadge("3")
        } actions: {
            InnoButton("[[Новый сайт|New site]]", icon: .plus) {}
        }
    }
}
