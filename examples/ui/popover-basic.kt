@Composable
fun Example() {
    InnoPopover(
        align = InnoAlign.Start,
        content = { InnoBody("[[Привезём завтра с 9:00 до 18:00. Курьер позвонит за час.|We deliver tomorrow from 9:00 to 18:00. The courier calls an hour before.]]") },
    ) { open ->
        InnoButton("[[Доставка|Delivery]]", variant = InnoButtonVariant.Outline, onClick = open)
    }
}
