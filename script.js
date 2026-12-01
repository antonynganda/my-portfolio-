/* =========================
   SINGLE TYPEWRITER EFFECT
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const typedText = document.getElementById("typed-text");
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    // If the element is missing, stop safely
    if (!typedText) return;

    // Roles displayed in the portfolio
    const roles = [
        "Software Engineer",
        "Web Designer",
        "IT Support Specialist",
        "Software Developer",
        "Computer Scientist"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    const typingSpeed = 100;
    const deletingSpeed = 55;
    const pauseAfterTyping = 1500;
    const pauseBeforeTyping = 500;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (deleting) {

            characterIndex--;

        } else {

            characterIndex++;

        }

        // Display only the text
        typedText.textContent = currentRole.substring(
            0,
            characterIndex
        );

        // Finished typing the current role
        if (!deleting && characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, pauseAfterTyping);
            return;

        }

        // Finished deleting the current role
        if (deleting && characterIndex === 0) {

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

            setTimeout(typeEffect, pauseBeforeTyping);
            return;

        }

        setTimeout(
            typeEffect,
            deleting ? deletingSpeed : typingSpeed
        );
    }

    // Start typing only once
    typeEffect();


    /* =========================
       MOBILE MENU
    ========================= */

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("active");

        });

        // Close menu after clicking a link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

            });

        });

    }

});
    
