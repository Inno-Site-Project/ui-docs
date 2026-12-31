@Composable
fun Example(open: (String) -> Unit) {
    CorpGrid(columns = 6) {
        CorpPartnerLogo("[[Альфа|Alpha]]", onClick = { open("https://example.com") })
        CorpPartnerLogo("[[Восток|Vostok]]")
        CorpPartnerLogo("[[Меридиан|Meridian]]")
        CorpPartnerLogo("[[Север|Sever]]")
    }
}
