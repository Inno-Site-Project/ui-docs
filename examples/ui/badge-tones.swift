struct Example: View {
    var body: some View {
        InnoFlow {
            InnoBadge("[[Черновик|Draft]]")
            InnoBadge("[[Новый|New]]", tone: .brand)
            InnoBadge("[[Опубликован|Published]]", tone: .success, dot: true)
            InnoBadge("[[Ждёт оплаты|Payment due]]", tone: .warning)
            InnoBadge("[[Отклонён|Rejected]]", tone: .danger)
            InnoBadge("[[На проверке|In review]]", tone: .info)
            InnoBadge("Business", tone: .dark)
            InnoBadge("[[Архив|Archived]]", tone: .outline)
        }
    }
}
