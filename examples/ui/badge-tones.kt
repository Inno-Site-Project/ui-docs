@Composable
fun Example() {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        InnoBadge("[[Черновик|Draft]]")
        InnoBadge("[[Новый|New]]", tone = InnoTone.Brand)
        InnoBadge("[[Опубликован|Published]]", tone = InnoTone.Success, dot = true)
        InnoBadge("[[Ждёт оплаты|Payment due]]", tone = InnoTone.Warning)
        InnoBadge("[[Отклонён|Rejected]]", tone = InnoTone.Danger)
        InnoBadge("[[На проверке|In review]]", tone = InnoTone.Info)
        InnoBadge("Business", tone = InnoTone.Dark)
        InnoBadge("[[Архив|Archived]]", tone = InnoTone.Outline)
    }
}
