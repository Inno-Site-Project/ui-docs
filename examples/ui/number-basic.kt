@Composable
fun Example() {
    var count by remember { mutableStateOf<Double?>(2.0) }
    InnoNumberInput(count, min = 1.0, max = 99.0) { count = it }
}
