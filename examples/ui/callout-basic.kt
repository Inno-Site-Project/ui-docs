@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoCallout("[[Обычно это занимает час.|This usually takes an hour.]]", title = "[[Домен подключается|The domain is being connected]]", icon = InnoIcons.Info)
        InnoCallout("[[Тариф заканчивается через три дня.|Your plan ends in three days.]]", tone = InnoTone.Warning, icon = InnoIcons.TriangleAlert)
        InnoCallout("[[Оплата не прошла.|The payment failed.]]", tone = InnoTone.Danger)
        InnoPlanGate("[[Свой домен есть на тарифе Business|A custom domain comes with the Business plan]]", action = { InnoButton("[[Подключить|Upgrade]]", size = InnoButtonSize.Sm) {} })
    }
}
