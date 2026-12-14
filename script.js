var btn = document.getElementById("themeToggle");
var box = document.getElementById("searchBox");
if (localStorage.getItem("theme") == "dark") {
    document.body.classList.add("dark");
    btn.textContent = "Light mode";
}
btn.addEventListener("click", function () {
    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        btn.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    } else {
        document.body.classList.add("dark");
        btn.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    }
});
if (box != null) {
    box.addEventListener("input", function () {
        var word = box.value.toLowerCase();
        var cards = document.getElementsByClassName("card");

        for (var i = 0; i < cards.length; i++) {
            var t = cards[i].textContent.toLowerCase();
            if (t.indexOf(word) != -1) {
                cards[i].style.display = "";
            } else {
                cards[i].style.display = "none";
            }
        }
    });
}