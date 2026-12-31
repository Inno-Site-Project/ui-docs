struct Example: View {
    let photos = ["office", "work", "hero"]

    var body: some View {
        InnoCarousel(count: photos.count, height: 200, interval: 6, label: "[[Фото офиса|Office photos]]") { i in
            Image(photos[i]).resizable().scaledToFill()
        }
    }
}
