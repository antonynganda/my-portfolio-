
/* =========================
   ANIMATED TYPING EFFECT
========================= */

const roles = [
    "Software Engineer",
    "Web Developer",
    "IT Support Specialist",
    "Software Developer",
    "Computer Science Graduate",
    "Tech Enthusiast"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

        setTimeout(typeEffect, 100);
    }

    else {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeEffect, 400);
            return;
        }

        setTimeout(typeEffect, 50);
    }
}

typeEffect();


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});


// Close menu when a link is clicked

const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


/* =========================
   AUTOMATIC FOOTER YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();

