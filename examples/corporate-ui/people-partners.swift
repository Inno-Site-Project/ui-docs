struct Example: View {
    let open: (String) -> Void

    var body: some View {
        CorpGrid(columns: 6) {
            CorpPartnerLogo("[[Альфа|Alpha]]", action: { open("https://example.com") })
            CorpPartnerLogo("[[Восток|Vostok]]")
            CorpPartnerLogo("[[Меридиан|Meridian]]")
            CorpPartnerLogo("[[Север|Sever]]")
        }
    }
}
