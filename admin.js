// ============================
// ADMIN DASHBOARD JAVASCRIPT
// ============================

// MOBILE SIDEBAR

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});


// NAVIGATION

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        sidebar.classList.remove("open");

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// DASHBOARD COUNTERS

document.getElementById("projectCount").textContent = "2";
document.getElementById("skillCount").textContent = "8";


// MOBILE OUTSIDE CLICK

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


// ============================
// PROFILE MANAGEMENT
// ============================

const profileForm = document.getElementById("profileForm");

const adminName = document.getElementById("adminName");
const adminTitle = document.getElementById("adminTitle");
const adminEmail = document.getElementById("adminEmail");
const adminBio = document.getElementById("adminBio");

const profileMessage = document.getElementById("profileMessage");


// Default profile data

const defaultProfile = {
    name: "Antony Nganda",
    title: "Software Engineer | Web Designer | IT Support",
    email: "antonynganda563@gmail.com",
    bio: "BSc Computer Science graduate from Chuka University."
};


// Load profile from browser storage

function loadProfile() {

    const savedProfile = localStorage.getItem("antonyProfile");

    const profile = savedProfile
        ? JSON.parse(savedProfile)
        : defaultProfile;

    adminName.value = profile.name;
    adminTitle.value = profile.title;
    adminEmail.value = profile.email;
    adminBio.value = profile.bio;

}


// Save profile

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const profile = {
        name: adminName.value.trim(),
        title: adminTitle.value.trim(),
        email: adminEmail.value.trim(),
        bio: adminBio.value.trim()
    };

    localStorage.setItem(
        "antonyProfile",
        JSON.stringify(profile)
    );

    profileMessage.textContent =
        "Profile saved successfully in this browser!";

    setTimeout(() => {
        profileMessage.textContent = "";
    }, 4000);

});


// Initialize

loadProfile();

console.log("Antony Nganda Admin Dashboard initialized.");
