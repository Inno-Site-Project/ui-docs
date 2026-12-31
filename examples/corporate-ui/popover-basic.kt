@Composable
fun Example() {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        CorpPopover(content = { CorpParagraph("[[Каждый день с 9:00 до 18:00.|Every day from 9:00 to 18:00.]]") }, align = InnoAlign.Start) { open ->
            CorpButton("[[Часы работы|Opening hours]]", variant = CorpButtonVariant.Outline, onClick = open)
        }
        CorpTooltip("[[Ответим за час|We reply within an hour]]") { CorpButton("[[Наведите|Hover me]]", variant = CorpButtonVariant.Soft) {} }
    }
}
