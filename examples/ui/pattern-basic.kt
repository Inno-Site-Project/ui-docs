@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoPattern(InnoPatternKind.Street, Modifier.fillMaxWidth().height(150.dp))
        InnoPattern(InnoPatternKind.Tiles, Modifier.fillMaxWidth().height(160.dp).background(Color(0xFF17171A)), tone = InnoPatternTone.Dark)
        InnoPattern(InnoPatternKind.Waves, Modifier.fillMaxWidth().height(160.dp).background(Color(0xFFFFE6D5)), tone = InnoPatternTone.Peach)
    }
}
