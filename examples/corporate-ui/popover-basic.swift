struct Example: View {
    var body: some View {
        HStack(spacing: 8) {
            CorpPopover(align: .start) { _ in
                CorpParagraph("[[Каждый день с 9:00 до 18:00.|Every day from 9:00 to 18:00.]]")
            } trigger: { open in
                CorpButton("[[Часы работы|Opening hours]]", variant: .outline, action: open)
            }
            CorpButton("[[Наведите|Hover me]]", variant: .soft) {}
                .corpTooltip("[[Ответим за час|We reply within an hour]]")
        }
    }
}
