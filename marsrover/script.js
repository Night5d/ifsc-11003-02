// This button opens and closes the navigation menu.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("is-open");

    if (menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
    } else {
        menuButton.setAttribute("aria-expanded", "true");
    }
});

// Close the menu after a navigation link is clicked.
const navLinks = document.querySelectorAll(".primary-nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// This button changes between dark mode and light mode.
const themeButton = document.querySelector(".theme-toggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.setAttribute("aria-pressed", "true");
        themeButton.innerHTML = "☀ <span>Dark mode</span>";
    } else {
        themeButton.setAttribute("aria-pressed", "false");
        themeButton.innerHTML = "☾ <span>Light mode</span>";
    }
});