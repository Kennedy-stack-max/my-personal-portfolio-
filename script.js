/* =========================================
   1. DARK MODE AND LIGHT MODE
========================================= */

// Get the theme button and icon
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// Get the body element
const body = document.body;


// Function to enable dark mode
function enableDarkMode() {

    body.classList.add("dark-mode");

    themeIcon.textContent = "☀️";

    themeToggle.setAttribute("aria-label", "Switch to light mode");

    localStorage.setItem("portfolio-theme", "dark");

}


// Function to enable light mode
function enableLightMode() {

    body.classList.remove("dark-mode");

    themeIcon.textContent = "🌙";

    themeToggle.setAttribute("aria-label", "Switch to dark mode");

    localStorage.setItem("portfolio-theme", "light");

}


// Check saved theme when the website loads
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {

    enableDarkMode();

} else {

    enableLightMode();

}


// Switch theme when button is clicked
themeToggle.addEventListener("click", function () {

    if (body.classList.contains("dark-mode")) {

        enableLightMode();

    } else {

        enableDarkMode();

    }

});


/* =========================================
   2. CV DOWNLOAD CHECK
========================================= */

// The CV file must be inside the document folder
// and must be named cv.pdf.

const cvLinks = document.querySelectorAll(
    'a[href="document/cv.pdf"]'
);

cvLinks.forEach(function (link) {

    link.setAttribute("download", "Kennedy-Sichula-CV.pdf");

});


/* =========================================
   3. SMOOTH NAVIGATION
========================================= */

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   4. CURRENT YEAR IN FOOTER
========================================= */

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        "© " + new Date().getFullYear() +
        " Kennedy Sichula. All rights reserved.";

}