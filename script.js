const roles = [
    "Software Engineer",
    "Web Designer",
    "IT Support Specialist",
    "Frontend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        typingElement.textContent =
            currentRole.substring(0, charIndex--);
    } else {
        typingElement.textContent =
            currentRole.substring(0, charIndex++);
    }

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();
