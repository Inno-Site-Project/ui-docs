struct Example: View {
    var body: some View {
        VStack(spacing: 12) {
            InnoCallout("[[Обычно это занимает час.|This usually takes an hour.]]", title: "[[Домен подключается|The domain is being connected]]", icon: .info)
            InnoCallout("[[Тариф заканчивается через три дня.|Your plan ends in three days.]]", tone: .warning, icon: .triangleAlert)
            InnoCallout("[[Оплата не прошла.|The payment failed.]]", tone: .danger)
            InnoPlanGate("[[Свой домен есть на тарифе Business|A custom domain comes with the Business plan]]") {
                InnoButton("[[Подключить|Upgrade]]", size: .sm) {}
            }
        }
    }
}
