class Example extends StatelessWidget {
  const Example({super.key, required this.send});
  final Future<void> Function(String name, String phone) send;

  @override
  Widget build(BuildContext context) => InnoCard(
    children: [
      InnoCardBody(
        top: true,
        child: InnoCallbackForm(
          title: '[[Перезвоним за час|We call back within an hour]]',
          onSubmit: send,
        ),
      ),
    ],
  );
}
