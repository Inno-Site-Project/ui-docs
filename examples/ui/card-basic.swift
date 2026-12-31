struct Example: View {
    @Environment(\.inno) private var theme

    var body: some View {
        InnoCard {
            InnoCardHeader("[[Место на диске|Storage]]", description: "[[Фото и файлы сайта|Site photos and files]]") {
                InnoButton("[[Очистить|Clean up]]", variant: .outline, size: .sm) {}
            }
            InnoCardBody { InnoProgress(66) }
            InnoCardFooter { InnoBody("[[Занято 6,6 из 10 ГБ|6.6 of 10 GB used]]", color: theme.colors.mutedForeground) }
        }
    }
}
