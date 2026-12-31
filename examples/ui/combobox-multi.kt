@Composable
fun Example() {
    var days by remember { mutableStateOf(listOf("mon", "wed")) }
    var tags by remember { mutableStateOf(listOf("[[кофе|coffee]]")) }
    val options = listOf(InnoOption("mon", "[[Понедельник|Monday]]"), InnoOption("tue", "[[Вторник|Tuesday]]"), InnoOption("wed", "[[Среда|Wednesday]]"))
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        InnoMultiSelect(days, options, label = "[[Рабочие дни|Working days]]") { days = it }
        InnoTagsInput(tags, placeholder = "[[Добавьте метку|Add a tag]]", max = 5) { tags = it }
    }
}
