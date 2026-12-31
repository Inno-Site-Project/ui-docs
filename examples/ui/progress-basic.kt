@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoProgress(40f)
        InnoProgress(85f)
        InnoProgress(97f)
        InnoProgress(60f, tone = InnoTone.Success)
    }
}
