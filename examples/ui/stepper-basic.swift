struct Example: View {
    var body: some View {
        InnoStepper(["[[Компания|Company]]", "[[Логотип|Logo]]", "[[Сотрудники|Team]]", "[[Готово|Done]]"], current: 1)
    }
}
