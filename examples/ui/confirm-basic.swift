struct Example: View {
    let delete: () -> Void
    @State private var asking = false

    var body: some View {
        InnoButton("[[Удалить заказ|Delete the order]]", variant: .danger) { asking = true }
            .innoConfirmDialog(
                isPresented: $asking,
                title: "[[Удалить заказ 1042?|Delete order 1042?]]",
                description: "[[Вернуть его не получится.|This cannot be undone.]]",
                confirmLabel: "[[Удалить|Delete]]",
                danger: true,
                onConfirm: delete
            )
    }
}
