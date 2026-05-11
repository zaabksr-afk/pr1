// WAIT FOR PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // LOGIN SYSTEM
    // =========================
    const loginForm = document.querySelector(".login-form");
    const loginPage = document.getElementById("loginPage");
    const landingPage = document.getElementById("landingPage");
    const logoutBtn = document.getElementById("logoutBtn");

    function showLandingPage() {
        if (loginPage) loginPage.style.display = "none";
        if (landingPage) landingPage.style.display = "block";
    }

    function showLoginPage() {
        if (loginPage) loginPage.style.display = "flex";
        if (landingPage) landingPage.style.display = "none";
    }

    // Check login status
    if (localStorage.getItem("isLoggedIn") === "true") {
        showLandingPage();
    }

    // LOGIN
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = document.getElementById("email")?.value;
            const password = document.getElementById("password")?.value;

            if (email && password) {
                localStorage.setItem("isLoggedIn", "true");
                showLandingPage();
            } else {
                alert("Please enter email and password.");
            }
        });
    }

    // LOGOUT
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("isLoggedIn");
            showLoginPage();
        });
    }

    // =========================
    // HAMBURGER MENU
    // =========================
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
            });
        });
    }

    // =========================
    // NAVBAR SCROLL EFFECT
    // =========================
    window.addEventListener("scroll", () => {
        const navbar = document.getElementById("navbar");

        if (navbar) {
            navbar.style.boxShadow =
                window.scrollY > 50
                    ? "0 5px 15px rgba(0,0,0,0.1)"
                    : "none";
        }
    });

    // =========================
    // SCROLL REVEAL
    // =========================
    function revealOnScroll() {
        const reveals = document.querySelectorAll(".reveal");

        reveals.forEach((el) => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    // =========================
    // CARD NAVIGATION (FIXED)
    // =========================
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("click", () => {

            const label = card.querySelector(".label")?.innerText || "";

            if (label.includes("Anniversary")) {
                window.location.href = "anniversary.html";
            }
            else if (label.includes("Birthday")) {
                window.location.href = "birthday.html";
            }
            else if (label.includes("Congratulatory")) {
                window.location.href = "congrats.html";
            }
            else if (label.includes("Get Well")) {
                window.location.href = "getwell.html";
            }
            else if (label.includes("Apology")) {
                window.location.href = "apology.html";
            }
            else if (label.includes("Romantic")) {
                window.location.href = "romantic.html";
            }
            else if (label.includes("Sympathy")) {
                window.location.href = "sympathy.html";
            }
            else if (label.includes("Thank You")) {
                window.location.href = "thankyou.html";
            }

        });
    });

});