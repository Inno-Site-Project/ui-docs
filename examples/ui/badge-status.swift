struct Example: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            InnoLiveStatus("[[На связи|Online]]", on: true)
            InnoLiveStatus("[[Не в сети|Offline]]")
            HStack { InnoStatusDot(.online); InnoBody("[[Сервер работает|The server is up]]") }
            HStack { InnoStatusDot(.degraded); InnoBody("[[Отвечает медленно|Responding slowly]]") }
        }
    }
}
