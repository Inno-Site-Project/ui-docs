struct Example: View {
    let send: (_ name: String, _ phone: String) async throws -> Void

    var body: some View {
        InnoCard {
            InnoCardBody(top: true) {
                InnoCallbackForm(title: "[[Перезвоним за час|We call back within an hour]]", onSubmit: send)
            }
        }
    }
}
