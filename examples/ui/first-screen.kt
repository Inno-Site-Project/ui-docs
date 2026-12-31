class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            InnoTheme {
                InnoToastProvider { Orders() }
            }
        }
    }
}

@Composable
fun Orders() {
    val toast = LocalInnoToast.current
    Column(Modifier.fillMaxSize().background(InnoTheme.colors.background).padding(16.dp)) {
        InnoCard {
            InnoCardHeader("[[Заказы|Orders]]", description = "[[За сегодня|Today]]")
            InnoCardBody { InnoButton("[[Создать заказ|Create an order]]") { toast.show("[[Заказ создан|Order created]]") } }
        }
    }
}
