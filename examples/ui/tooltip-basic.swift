struct Example: View {
    var body: some View {
        InnoIconButton(.link, label: "[[Поделиться ссылкой|Share the link]]", variant: .outline) {}
            .innoTooltip("[[Поделиться ссылкой|Share the link]]")
    }
}
