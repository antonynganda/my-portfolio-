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
// ============================
// PROJECT MANAGEMENT
// ============================

const projectForm = document.getElementById("projectForm");

const projectName = document.getElementById("projectName");
const projectDescription = document.getElementById("projectDescription");
const projectTech = document.getElementById("projectTech");
const projectGithub = document.getElementById("projectGithub");
const projectDemo = document.getElementById("projectDemo");

const projectsList = document.getElementById("projectsList");
const projectMessage = document.getElementById("projectMessage");


// Load saved projects

function getProjects() {

    try {
        return JSON.parse(localStorage.getItem("antonyProjects")) || [];
    } catch (error) {
        return [];
    }

}


// Save projects

function saveProjects(projects) {

    localStorage.setItem(
        "antonyProjects",
        JSON.stringify(projects)
    );

}


// Display projects

function displayProjects() {

    const projects = getProjects();

    projectsList.replaceChildren();

    document.getElementById("projectCount").textContent =
        projects.length;

    if (projects.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-projects";
        empty.textContent = "No projects added yet.";

        projectsList.appendChild(empty);

        return;

    }


    projects.forEach((project, index) => {

        const card = document.createElement("div");

        card.className = "project-item";


        // Project title

        const title = document.createElement("h3");

        title.textContent = project.name;

        card.appendChild(title);


        // Description

        const description = document.createElement("p");

        description.textContent = project.description;

        card.appendChild(description);


        // Technologies

        const techContainer = document.createElement("div");

        techContainer.className = "project-tech";

        project.technologies.split(",").forEach(tech => {

            const tag = document.createElement("span");

            tag.className = "tech-tag";
            tag.textContent = tech.trim();

            techContainer.appendChild(tag);

        });

        card.appendChild(techContainer);


        // Links

        const links = document.createElement("div");

        links.className = "project-links";


        if (project.github) {

            const githubLink = document.createElement("a");

            githubLink.href = project.github;
            githubLink.textContent = "GitHub";
            githubLink.target = "_blank";
            githubLink.rel = "noopener noreferrer";

            links.appendChild(githubLink);

        }


        if (project.demo) {

            const demoLink = document.createElement("a");

            demoLink.href = project.demo;
            demoLink.textContent = "Live Demo";
            demoLink.target = "_blank";
            demoLink.rel = "noopener noreferrer";

            links.appendChild(demoLink);

        }

        card.appendChild(links);


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-project";
        deleteButton.textContent = "Delete Project";

        deleteButton.addEventListener("click", () => {

            const confirmed = confirm(
                "Are you sure you want to delete this project?"
            );

            if (!confirmed) return;

            const updatedProjects = getProjects();

            updatedProjects.splice(index, 1);

            saveProjects(updatedProjects);

            displayProjects();

        });


        card.appendChild(deleteButton);

        projectsList.appendChild(card);

    });

}


// Add project

projectForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const project = {

        name: projectName.value.trim(),

        description: projectDescription.value.trim(),

        technologies: projectTech.value.trim(),

        github: projectGithub.value.trim(),

        demo: projectDemo.value.trim()

    };


    // Save new project

    const projects = getProjects();

    projects.push(project);

    saveProjects(projects);


    // Reset form

    projectForm.reset();


    // Refresh projects

    displayProjects();


    // Success message

    projectMessage.textContent =
        "Project added successfully!";

    setTimeout(() => {

        projectMessage.textContent = "";

    }, 4000);

});


// Initialize project manager

displayProjects();
