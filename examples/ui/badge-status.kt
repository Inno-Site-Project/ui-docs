@Composable
fun Example() {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        InnoLiveStatus("[[На связи|Online]]", on = true)
        InnoLiveStatus("[[Не в сети|Offline]]")
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            InnoStatusDot(InnoStatus.Online)
            InnoBody("[[Сервер работает|The server is up]]")
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            InnoStatusDot(InnoStatus.Degraded)
            InnoBody("[[Отвечает медленно|Responding slowly]]")
        }
    }
}
