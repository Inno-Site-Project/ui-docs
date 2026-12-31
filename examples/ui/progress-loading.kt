@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoSpinner(label = "[[Загружаем|Loading]]")
        InnoCard {
            InnoCardBody(top = true) {
                InnoSkeleton(Modifier.fillMaxWidth(.66f).height(20.dp))
                InnoSkeleton(Modifier.fillMaxWidth().height(20.dp))
                InnoSkeleton(Modifier.fillMaxWidth(.5f).height(20.dp))
            }
        }
    }
}
