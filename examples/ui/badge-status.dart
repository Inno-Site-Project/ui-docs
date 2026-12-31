class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) => const Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 12,
    children: [
      InnoLiveStatus('[[На связи|Online]]', on: true),
      InnoLiveStatus('[[Не в сети|Offline]]'),
      Row(
        spacing: 8,
        children: [InnoStatusDot(InnoStatus.online), Text('[[Сервер работает|The server is up]]')],
      ),
      Row(
        spacing: 8,
        children: [
          InnoStatusDot(InnoStatus.degraded),
          Text('[[Отвечает медленно|Responding slowly]]'),
        ],
      ),
    ],
  );
}
