struct Example: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            CorpAvatar("[[Мадина Юсупова|Madina Yusupova]]")
            CorpProgress(64, label: "[[Готово|Done]]")
            CorpSeparator(space: 0)
            CorpSkeleton().frame(height: 64)
        }
    }
}
