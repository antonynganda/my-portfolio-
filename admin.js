// ============================
// ADMIN DASHBOARD JAVASCRIPT
// ============================

// MOBILE SIDEBAR TOGGLE

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});


// CLOSE SIDEBAR WHEN LINK IS CLICKED ON MOBILE

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        sidebar.classList.remove("open");

        // Active navigation styling
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// DASHBOARD COUNTERS

// These are demonstration values.
// We will connect real project and skill data later.

document.getElementById("projectCount").textContent = "2";

document.getElementById("skillCount").textContent = "8";


// MOBILE SIDEBAR OUTSIDE CLICK

document.addEventListener("click", (event) => {

    if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        sidebar.classList.remove("open");

    }

});


// DASHBOARD INITIALIZATION

console.log("Antony Nganda Portfolio Admin loaded successfully.");
