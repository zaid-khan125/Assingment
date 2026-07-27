console.log("hello world")

var head = document.getElementById("head1")
var btn = document.getElementById("firstBtn")

function domMan() {
    head.innerText = " Today is Third last class of Dom Manipulation"
    head.style.color = "blue"
}

btn.addEventListener("click", domMan)