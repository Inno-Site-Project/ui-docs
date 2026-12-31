struct Example: View {
    @State private var tab = "general"

    var body: some View {
        HStack(alignment: .top, spacing: 14) {
            InnoSideTabs(selection: $tab, tabs: [
                InnoTab("[[Общие|General]]", value: "general", icon: .settings),
                InnoTab("[[Домены|Domains]]", value: "domains", icon: .globe),
                InnoTab("[[Уведомления|Notifications]]", value: "alerts", icon: .bell),
            ])
            InnoCard {
                InnoCardBody(top: true) {
                    switch tab {
                    case "general": InnoBody("[[Название, язык и часовой пояс.|Name, language and time zone.]]")
                    case "domains": InnoBody("[[Адреса сайта.|Site addresses.]]")
                    default: InnoBody("[[Почта и Telegram.|E-mail and Telegram.]]")
                    }
                }
            }
        }
    }
}
