struct Example: View {
    var body: some View {
        InnoPopover(align: .start) { _ in
            InnoBody("[[Привезём завтра с 9:00 до 18:00. Курьер позвонит за час.|We deliver tomorrow from 9:00 to 18:00. The courier calls an hour before.]]")
        } trigger: { open in
            InnoButton("[[Доставка|Delivery]]", variant: .outline, action: open)
        }
    }
}
