struct Example: View {
    @State private var days = ["mon", "wed"]
    @State private var tags = ["[[кофе|coffee]]"]

    var body: some View {
        VStack(spacing: 16) {
            InnoMultiSelect(selection: $days, options: [
                InnoOption("[[Понедельник|Monday]]", value: "mon"),
                InnoOption("[[Вторник|Tuesday]]", value: "tue"),
                InnoOption("[[Среда|Wednesday]]", value: "wed"),
            ], label: "[[Рабочие дни|Working days]]")
            InnoTagsInput(tags: $tags, placeholder: "[[Добавьте метку|Add a tag]]", max: 5)
        }
    }
}
