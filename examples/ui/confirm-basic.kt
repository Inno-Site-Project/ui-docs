@Composable
fun Example(delete: () -> Unit) {
    var open by remember { mutableStateOf(false) }
    InnoButton("[[Удалить заказ|Delete the order]]", variant = InnoButtonVariant.Danger) { open = true }
    InnoConfirmDialog(
        open,
        onDismiss = { open = false },
        title = "[[Удалить заказ 1042?|Delete order 1042?]]",
        description = "[[Вернуть его не получится.|This cannot be undone.]]",
        confirmLabel = "[[Удалить|Delete]]",
        danger = true,
        onConfirm = delete,
    )
}
