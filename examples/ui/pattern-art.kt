@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoArt(InnoArtKind.Empty)
        InnoArt(InnoArtKind.NotFound)
        InnoPattern(InnoPatternKind.SceneSite, Modifier.fillMaxWidth().height(200.dp).background(InnoTheme.colors.brand), tone = InnoPatternTone.Orange)
    }
}
