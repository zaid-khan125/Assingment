var icon = document.getElementById("icon");
var iconText = icon.querySelector("span");

icon.addEventListener("click", function () {

    document.body.classList.toggle("active");
    console.log(icon);

    if (document.body.classList.contains("active")) {

        iconText.textContent = "light_mode";
        icon.setAttribute("aria-label", "Switch to light theme");

    } else {

        iconText.textContent = "dark_mode";
        icon.setAttribute("aria-label", "Switch to dark theme");

    }

});
























