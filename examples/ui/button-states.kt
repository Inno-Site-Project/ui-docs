@Composable
fun Example() {
    var saving by remember { mutableStateOf(false) }
    LaunchedEffect(saving) {
        if (saving) {
            delay(1500)
            saving = false
        }
    }
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoButton("[[Сохранить|Save]]", loading = saving) { saving = true }
        InnoButton("[[Недоступна|Disabled]]", enabled = false) {}
        InnoButton("[[На всю ширину|Full width]]", variant = InnoButtonVariant.Outline, expand = true) {}
    }
}
